# Explore Aracaju
MVP acadêmico de turismo em Aracaju-SE. Público-alvo: moradores e visitantes. Objetivo: facilitar a descoberta e localização de atrações.

## Executar
Abra a pasta no VS Code e execute index.html com Live Server. Internet necessária para mapas, fotos e APIs. Não exige chave de API.

## Arquitetura
HTML, CSS, JavaScript, Leaflet, OpenStreetMap, Overpass API e MediaWiki API (fotografias livres consultadas por título, quando disponíveis). Se não houver foto, o site informa a indisponibilidade. Os links de crédito levam ao artigo de origem, onde se pode consultar a licença da imagem. O catálogo local possui seis destinos e coordenadas aproximadas. A Overpass adiciona destinos dinamicamente; em falha, o catálogo permanece disponível.

## Estrutura
- index.html: página inicial
- style.css: layout responsivo
- dados.js: catálogo e consulta de fotos
- script.js: busca, filtros, mapa e Overpass
- detalhe.js: lógica das páginas individuais
- pages/: seis páginas individuais e uma página dinâmica para resultados da API

## Publicação
Envie todos os arquivos ao GitHub e habilite GitHub Pages na branch principal.

## Limitações
APIs públicas podem falhar ou limitar requisições. Fotos dependem de correspondência na Wikipédia; não há garantia de imagem para todos os locais. Coordenadas locais aproximadas. Não há backend próprio.

## Imagens
Consulta Wikipédia, Wikimedia Commons e referências de arquivos do OpenStreetMap. Ilustrações SVG locais são exibidas quando não há fotografia confirmada. Os links Wikimedia permitem conferir autoria e licença.
