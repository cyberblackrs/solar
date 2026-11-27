$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot 'dist'))
$rootPrefix = $root.TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
$listener = $null
$port = 8000
for ($candidate = 8000; $candidate -lt 8100; $candidate++) {
    $probe = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $candidate)
    try {
        $probe.Start(128)
        $listener = $probe
        $port = $candidate
        break
    } catch {
        $probe.Stop()
    }
}
if ($null -eq $listener) { throw 'Nenhuma porta livre entre 8000 e 8099.' }

$types = @{
    '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'
    '.js'='text/javascript; charset=utf-8'; '.json'='application/json; charset=utf-8'
    '.svg'='image/svg+xml'; '.png'='image/png'; '.jpg'='image/jpeg'
    '.jpeg'='image/jpeg'; '.webp'='image/webp'; '.gif'='image/gif'
    '.ico'='image/x-icon'; '.mp4'='video/mp4'; '.webm'='video/webm'
    '.woff'='font/woff'; '.woff2'='font/woff2'; '.ttf'='font/ttf'
    '.otf'='font/otf'; '.pdf'='application/pdf'
}

function Write-Headers($stream, $status, $type, [long]$length, $extra) {
    $headers = "HTTP/1.1 $status`r`nContent-Type: $type`r`nContent-Length: $length`r`nConnection: close`r`nAccept-Ranges: bytes`r`n$extra`r`n"
    $bytes = [Text.Encoding]::ASCII.GetBytes($headers)
    $stream.Write($bytes, 0, $bytes.Length)
}

$url = "http://127.0.0.1:$port/"
Write-Host ''
Write-Host 'DOT SOLAR - PREVIA INICIADA' -ForegroundColor Green
Write-Host $url
Write-Host 'Deixe esta janela aberta enquanto usa o site.'
Write-Host 'Para encerrar, feche esta janela ou aperte Ctrl+C.'
Write-Host ''
try { Start-Process $url } catch { Write-Host 'Abra o endereco acima no navegador.' }

try {
    while ($true) {
        # Polling keeps Ctrl+C responsive while no browser is connected.
        if (-not $listener.Pending()) { Start-Sleep -Milliseconds 40; continue }
        $client = $listener.AcceptTcpClient()
        $client.ReceiveTimeout = 5000
        $client.SendTimeout = 10000
        $stream = $null
        $reader = $null
        $file = $null
        try {
            $stream = $client.GetStream()
            $reader = [IO.StreamReader]::new($stream, [Text.Encoding]::ASCII, $false, 4096, $true)
            $line = $reader.ReadLine()
            if ([string]::IsNullOrEmpty($line)) { continue }
            $parts = $line.Split(' ')
            if ($parts.Length -lt 2) { continue }
            $method = $parts[0]
            $requestHeaders = @{}
            for ($i = 0; $i -lt 100; $i++) {
                $line = $reader.ReadLine()
                if ([string]::IsNullOrEmpty($line)) { break }
                $colon = $line.IndexOf(':')
                if ($colon -gt 0) { $requestHeaders[$line.Substring(0,$colon).ToLowerInvariant()] = $line.Substring($colon+1).Trim() }
            }
            if ($method -ne 'GET' -and $method -ne 'HEAD') {
                Write-Headers $stream '405 Method Not Allowed' 'text/plain' 0 "Allow: GET, HEAD`r`n"
                continue
            }
            $path = [Uri]::UnescapeDataString(($parts[1] -split '\?',2)[0])
            $path = $path.Replace('/', [IO.Path]::DirectorySeparatorChar).TrimStart([IO.Path]::DirectorySeparatorChar)
            $target = [IO.Path]::GetFullPath((Join-Path $root $path))
            if ($target -ne $root -and -not $target.StartsWith($rootPrefix, [StringComparison]::OrdinalIgnoreCase)) {
                Write-Headers $stream '403 Forbidden' 'text/plain' 0 ''
                continue
            }
            if ([IO.Directory]::Exists($target)) { $target = Join-Path $target 'index.html' }
            if (-not [IO.File]::Exists($target)) {
                Write-Headers $stream '404 Not Found' 'text/plain' 0 ''
                continue
            }
            $file = [IO.File]::OpenRead($target)
            [long]$length = $file.Length
            [long]$start = 0
            [long]$end = $length - 1
            $status = '200 OK'
            $extra = ''
            $range = $requestHeaders['range']
            if ($range -and $range -match '^bytes=(\d*)-(\d*)$' -and $length -gt 0) {
                if ($Matches[1] -ne '') {
                    $start = [long]$Matches[1]
                    if ($Matches[2] -ne '') { $end = [Math]::Min([long]$Matches[2], $end) }
                } elseif ($Matches[2] -ne '') {
                    $start = [Math]::Max(0, $length - [long]$Matches[2])
                }
                if ($start -gt $end -or $start -ge $length) {
                    Write-Headers $stream '416 Range Not Satisfiable' 'text/plain' 0 "Content-Range: bytes */$length`r`n"
                    continue
                }
                $status = '206 Partial Content'
                $extra = "Content-Range: bytes $start-$end/$length`r`n"
            }
            [long]$remaining = $end - $start + 1
            $type = $types[[IO.Path]::GetExtension($target).ToLowerInvariant()]
            if (-not $type) { $type = 'application/octet-stream' }
            Write-Headers $stream $status $type $remaining $extra
            if ($method -ne 'HEAD') {
                [void]$file.Seek($start, [IO.SeekOrigin]::Begin)
                $buffer = New-Object byte[] 65536
                while ($remaining -gt 0) {
                    $read = $file.Read($buffer, 0, [int][Math]::Min($remaining, $buffer.Length))
                    if ($read -eq 0) { break }
                    $stream.Write($buffer, 0, $read)
                    $remaining -= $read
                }
            }
        } catch {
            # Browsers may cancel image/video downloads while navigating.
            Write-Verbose $_.Exception.Message
        } finally {
            if ($file) { $file.Dispose() }
            if ($reader) { $reader.Dispose() }
            if ($stream) { $stream.Dispose() }
            $client.Close()
        }
    }
} finally {
    $listener.Stop()
}
