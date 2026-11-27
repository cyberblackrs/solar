@echo off
setlocal
title Dot Solar - Previa local
cd /d "%~dp0"
if not exist "%~dp0dist\index.html" (
    echo Extraia TODO o ZIP antes de iniciar.
    echo A pasta dist deve ficar ao lado deste arquivo.
    pause
    exit /b 1
)
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0INICIAR_SITE.ps1"
if errorlevel 1 (
    echo.
    echo Nao foi possivel iniciar. Copie o erro acima para pedir ajuda.
    pause
)
