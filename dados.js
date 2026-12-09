const destinos = [
    {
        id: 'orla', nome: 'Orla de Atalaia', categoria: 'Atrações', lat: -10.984, lon: -37.045, artigo: 'Orla de Atalaia', descricao: 'Um dos principais espaços de lazer da cidade, com calçadão, áreas esportivas e atrações à beira-mar.'
    },
    {
        id: 'museu', nome: 'Museu da Gente Sergipana', categoria: 'Cultura', lat: -10.914, lon: -37.049, artigo: 'Museu da Gente Sergipana', descricao: 'Museu dedicado à cultura, às tradições e à identidade do povo sergipano.'
    },
    {
        id: 'sementeira', nome: 'Parque da Sementeira', categoria: 'Parques', lat: -10.949, lon: -37.055, artigo: 'Parque da Sementeira', descricao: 'Área verde para caminhadas, lazer e contato com a natureza.'
    },
    {
        id: 'atalaia', nome: 'Praia de Atalaia', categoria: 'Praias', lat: -10.99, lon: -37.045, artigo: 'Praia de Atalaia (Aracaju)', descricao: 'Praia urbana conhecida pela extensa faixa de areia e pela proximidade da orla.'
    },
    {
        id: 'mercado', nome: 'Mercado Municipal Antônio Franco', categoria: 'Cultura', lat: -10.906, lon: -37.05, artigo: 'Mercado Municipal Antônio Franco', descricao: 'Espaço tradicional de comércio, artesanato e gastronomia regional.'
    },
    {
        id: 'oceanario', nome: 'Oceanário de Aracaju', categoria: 'Atrações', lat: -10.976, lon: -37.04, artigo: 'Oceanário de Aracaju', descricao: 'Espaço de educação ambiental dedicado à vida marinha e à conservação.'
    }
];
const normalizar = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// Busca imagens livres, com alternativa local quando não há foto confirmada.
const cacheFotos = new Map();
async function consultar(url, params) {
    const resposta = await fetch(url + '?' + new URLSearchParams({ ...params, format: 'json', origin: '*' }), {
        signal: AbortSignal.timeout(10000)
    });
    if (!resposta.ok) throw new Error('Falha na consulta');
    return resposta.json();
}
async function buscarFoto(p) {
    const wiki = 'https://pt.wikipedia.org/w/api.php';
    const commons = 'https://commons.wikimedia.org/w/api.php';
    const titulo = p.artigo || p.nome;
    if (p.imagemCommons) {
        const arquivo = p.imagemCommons.replace(/^File:/i, '');
        return { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(arquivo) + '?width=900', fonte: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(arquivo) };
    }
    try {
        const dados = await consultar(wiki, { action: 'query', titles: titulo, prop: 'pageimages', piprop: 'thumbnail|name', pithumbsize: 900, pilicense: 'free', redirects: 1 });
        const pagina = Object.values(dados.query.pages)[0];
        if (pagina.thumbnail && pagina.pageimage) return { url: pagina.thumbnail.source, fonte: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(pagina.pageimage) };
    } catch (erro) { console.warn('Wikipédia:', erro); }
    try {
        const dados = await consultar(commons, { action: 'query', generator: 'search', gsrsearch: '"' + p.nome + '" Aracaju filetype:bitmap', gsrnamespace: 6, gsrlimit: 12, prop: 'imageinfo', iiprop: 'url', iiurlwidth: 900 });
        const paginas = Object.values(dados.query?.pages || {});
        const nome = normalizar(p.nome);
        const pagina = paginas.find(item => normalizar(item.title.replace(/_/g, ' ')).includes(nome) && item.imageinfo?.[0]?.thumburl);
        if (pagina) return { url: pagina.imageinfo[0].thumburl, fonte: pagina.imageinfo[0].descriptionurl };
    } catch (erro) { console.warn('Commons:', erro); }
    return null;
}
function foto(p, el) {
    const img = document.createElement('img');
    const credito = document.createElement('a');
    img.className = 'photo';
    credito.className = 'credit';
    const local = document.body.dataset.id !== undefined || location.pathname.includes('/pages/') ? '../' : '';
    function alternativa() {
        img.onerror = null;
        img.src = local + 'images/' + ({ Praias: 'praia', Parques: 'parque', Cultura: 'cultura' }[p.categoria] || 'atracao') + '.svg';
        img.alt = 'Ilustração da categoria ' + p.categoria;
        credito.removeAttribute('href');
        credito.textContent = 'Imagem ilustrativa — fotografia não confirmada';
    }
    alternativa();
    el.replaceChildren(img, credito);
    const chave = p.id || p.nome;
    if (!cacheFotos.has(chave)) cacheFotos.set(chave, buscarFoto(p));
    cacheFotos.get(chave).then(resultado => {
        if (!resultado) return;
        img.onerror = alternativa;
        img.src = resultado.url;
        img.alt = 'Imagem encontrada para ' + p.nome;
        credito.href = resultado.fonte;
        credito.target = '_blank';
        credito.rel = 'noopener';
        credito.textContent = 'Wikimedia — conferir fotografia e créditos';
    }).catch(alternativa);
}
function rota(p) {
    return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(p.lat + ',' + p.lon);
}
