function positionMarkers(scale = 1) {
    const mapa = document.getElementById('mapa');
    const markers = document.querySelectorAll('.marker');

    markers.forEach(marker => {
        const uf = marker.dataset.uf;
        if (!uf) return;

        const path = document.getElementById('path-' + uf.toLowerCase());
        if (!path) return;

        const mapaRect = mapa.getBoundingClientRect();
        const pathRect = path.getBoundingClientRect();

        const offsetX = -10;
        const offsetY = -30;

        let centerX = (pathRect.left + pathRect.width / 2 - mapaRect.left + offsetX) / scale;
        let centerY = (pathRect.top + pathRect.height / 2 - mapaRect.top + offsetY) / scale;

        const sameUfMarkers = Array.from(markers).filter(m => m.dataset.uf === uf);
        const currentIndex = sameUfMarkers.indexOf(marker);
        centerX += (currentIndex * 20) / scale;

        marker.style.left = `${centerX}px`;
        marker.style.top = `${centerY}px`;
    });
}

function applyResponsiveScale() {
    const mapWrapper = document.querySelector('.map-wrapper');
    let scale = 1;

    if (window.innerWidth <= 1600 && window.innerWidth >= 1141) {
        scale = 0.9;
        mapWrapper.style.transform = 'scale(0.9)';
        mapWrapper.style.transformOrigin = 'top';
    } else {
        mapWrapper.style.transform = 'scale(1)';
    }

    // Espera o DOM ajustar o layout antes de posicionar os markers
    setTimeout(() => {
        positionMarkers(scale);
    }, 100);
}

window.onload = () => {
    applyResponsiveScale();
};

window.addEventListener('resize', () => {
    applyResponsiveScale();
});

document.querySelectorAll('.filter').forEach(label => {
    label.addEventListener('click', () => {
        // Ativa visualmente o filtro clicado
        document.querySelectorAll('.filter').forEach(f => f.classList.remove('active'));
        label.classList.add('active');

        const etapa = label.querySelector('input').value;

        document.querySelectorAll('svg path[id^="path-"]').forEach(path => {
            path.setAttribute('fill', '#D5D5DD');
        });

        const ufsComMarkers = new Set();
        document.querySelectorAll('.marker').forEach(marker => {
            const uf = marker.dataset.uf?.toLowerCase();
            if (uf) ufsComMarkers.add(uf);
        });

        ufsComMarkers.forEach(uf => {
            const path = document.getElementById('path-' + uf);
            if (path) path.setAttribute('fill', '#B9B9C6');
        });

        document.querySelectorAll('.marker').forEach(marker => {
            const markerEtapa = marker.dataset.etapa;
            const uf = marker.dataset.uf?.toLowerCase();
            const path = document.getElementById('path-' + uf);

            marker.classList.remove('active-2');

            if (markerEtapa === etapa) {
                //marker.classList.remove('hidden');
                marker.classList.add('active-2');

                if (path) {
                    path.setAttribute('fill', '#00D35C');
                }
            } else {
                //marker.classList.add('hidden');
            }
        });

        // Fecha o card se quiser
        const card = document.getElementById('info-card');
        card?.classList.remove('active');
    });
});


function showCard(event, title, desc, img, tagline, link, estado, tipo, fase) {
    event.stopPropagation();
    const card = document.getElementById('info-card');
    const $card = $(card);
    card.classList.add('active');

    const marker = event.currentTarget;
    const etapa = marker.dataset.etapa;

    document.querySelectorAll('.marker').forEach(m => m.classList.remove('active'));
    marker.classList.add('active');

    $card.fadeOut(100, function () {
        card.querySelector('#card-title').textContent = title;
        card.querySelector('#card-desc').textContent = desc;
        card.querySelector('#card-image').src = img;
        card.querySelector('#card-tagline').textContent = tagline;
        card.querySelector('#link-card').href = link;

        // Tipo
        card.querySelector('#card-tipo').innerHTML = `<img src="https://rioenergy.woolly.com.br/wp-content/themes/rioenergy/assets/img/icons/icon-small-${tipo.toLowerCase()}.svg" alt=""> &nbsp; ${tipo}`;

        // Fase
        const faseDiv = card.querySelector('.card .fase');
        faseDiv.classList.remove('_1', '_2', '_3');

        let faseClass = '';
        if (etapa === 'desenvolvimento') faseClass = '_1';
        else if (etapa === 'implantacao') faseClass = '_2';
        else if (etapa === 'operacao') faseClass = '_3';

        faseDiv.classList.add(faseClass);
        card.querySelector('#card-fase').innerHTML = `<img src="https://rioenergy.woolly.com.br/wp-content/themes/rioenergy/assets/img/icons/icon-small-${etapa}.svg" alt=""> &nbsp; ${fase}`;

        $card.addClass('active').fadeIn(100);
    });
}


function hideCard(e) {
    const card = document.getElementById('info-card');
    if (!card.contains(e.target)) {
        card.classList.remove('active');
        document.querySelectorAll('.marker').forEach(m => m.classList.remove('active'));
    }
}

document.addEventListener('click', hideCard);