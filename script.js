const $ = id => document.getElementById(id);
let pontos = [...destinos];
const mapa = typeof L !== 'undefined' ? L.map('mapa').setView([-10.95, -37.06], 12) : null;
if (mapa)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(mapa);
const markers = mapa ? L.layerGroup().addTo(mapa) : null;
function link(p) {
    return destinos.some(d => d.id === p.id) ? 'pages/' + p.id + '.html' : 'pages/destino.html?' + new URLSearchParams(p);
}
function render() {
    $('lista').replaceChildren();
    markers?.clearLayers();
    const vis = pontos.filter(p => normalizar(p.nome).includes(normalizar($('busca').value)) && ($('categoria').value === 'Todos' || p.categoria === $('categoria').value));
    if (!vis.length)
        $('lista').textContent = 'Nenhum destino encontrado.';
    for (const p of vis) {
        const card = document.createElement('article');
        card.className = 'card';
        const ph = document.createElement('div');
        ph.className = 'photo-wrap';
        foto(p, ph);
        const body = document.createElement('div');
        body.className = 'card-body';
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = p.categoria;
        const h = document.createElement('h3');
        h.textContent = p.nome;
        const a = document.createElement('a');
        a.className = 'btn';
        a.href = link(p);
        a.textContent = 'Conhecer destino';
        body.append(tag, h, a);
        card.append(ph, body);
        $('lista').append(card);
        if (markers) {
            const pop = document.createElement('a');
            pop.href = link(p);
            pop.textContent = p.nome;
            L.marker([p.lat, p.lon]).bindPopup(pop).addTo(markers);
        }
    }
}
async function carregar() {
    $('atualizar').disabled = true;
    $('status').textContent = 'Consultando Overpass API…';
    try {
        const q = '[out:json][timeout:25];area["boundary"="administrative"]["admin_level"="8"]["name"="Aracaju"]->.a;(nwr["tourism"~"^(attraction|museum|aquarium|viewpoint|gallery)$"]["name"](area.a);nwr["natural"="beach"]["name"](area.a);nwr["leisure"="park"]["name"](area.a););out center;';
        const r = await fetch('https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(q), {
            signal: AbortSignal.timeout(35000)
        });
        if (!r.ok)
            throw Error();
        const d = await r.json();
        if (!d.elements.length)
            throw Error();
        const seen = new Set(destinos.map(p => normalizar(p.nome)));
        pontos = [...destinos];
        for (const e of d.elements) {
            const t = e.tags || {}, lat = e.lat ?? e.center?.lat, lon = e.lon ?? e.center?.lon;
            if (!t.name || !Number.isFinite(lat) || !Number.isFinite(lon) || seen.has(normalizar(t.name)))
                continue;
            seen.add(normalizar(t.name));
            pontos.push({
                id: e.type + e.id, imagemCommons: t["wikimedia_commons"]?.startsWith("File:") ? t["wikimedia_commons"] : (t.image?.startsWith("File:") ? t.image : ""), artigo: t.wikipedia?.startsWith("pt:") ? t.wikipedia.slice(3) : t.name, nome: t.name, lat, lon, categoria: t.natural === 'beach' ? 'Praias' : t.leisure === 'park' ? 'Parques' : t.tourism === 'museum' || t.tourism === 'gallery' ? 'Cultura' : 'Atrações', descricao: 'Destino cadastrado no OpenStreetMap. Consulte a localização e confirme as informações antes da visita.'
            });
        }
        $('status').textContent = `${pontos.length} destinos (catálogo local + Overpass API).`;
    }
    catch {
        $('status').textContent = 'API indisponível no momento. Exibindo catálogo local com coordenadas aproximadas.';
    }
    finally {
        $('atualizar').disabled = false;
        render();
    }
}
$('busca').addEventListener('input', render);
$('categoria').addEventListener('change', render);
$('atualizar').addEventListener('click', carregar);
render();
carregar();
