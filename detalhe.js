const params = new URLSearchParams(location.search);
const p = destinos.find(d => d.id === document.body.dataset.id) || Object.fromEntries(params);
if (p.nome && Number.isFinite(Number(p.lat)) && Number.isFinite(Number(p.lon)) && p.lat && p.lon) {
    document.title = p.nome + ' | Explore Aracaju';
    document.querySelector('h1').textContent = p.nome;
    document.querySelector('.tag').textContent = p.categoria;
    document.querySelector('#descricao').textContent = p.descricao;
    document.querySelector('#rota').href = rota(p);
    foto(p, document.querySelector('.photo-wrap'));
    if (typeof L !== 'undefined') {
        const m = L.map('mapa').setView([Number(p.lat), Number(p.lon)], 15);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(m);
        L.marker([Number(p.lat), Number(p.lon)]).addTo(m);
    }
}
else {
    document.querySelector('h1').textContent = 'Destino não encontrado';
    document.querySelector('#rota').hidden = true;
}
