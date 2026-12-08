
// Lista de pontos turísticos de Aracaju
const atracoes = [
    {
        nome: "Orla de Atalaia",
        descricao: "Uma das áreas mais conhecidas de Aracaju, com espaços de lazer, restaurantes e paisagem litorânea.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Orla+de+Atalaia+Aracaju"
    },
    {
        nome: "Mercado Municipal Antônio Franco",
        descricao: "Espaço tradicional para conhecer produtos regionais, artesanato e culinária sergipana.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Mercado+Municipal+Antonio+Franco+Aracaju"
    },
    {
        nome: "Praia de Atalaia",
        descricao: "Praia bastante visitada, conhecida por sua faixa de areia e estrutura turística.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Praia+de+Atalaia+Aracaju"
    },
    {
        nome: "Parque da Sementeira",
        descricao: "Área verde destinada ao lazer, caminhadas e contato com a natureza.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Parque+da+Sementeira+Aracaju"
    }
];

// Elementos da página
const formulario = document.querySelector("form");
const campoPesquisa = document.querySelector("#pesquisa");
const secaoAtracoes = document.querySelector("#atracoes");

// Função para pesquisar pontos turísticos
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const pesquisa = campoPesquisa.value.toLowerCase().trim();

    const resultados = atracoes.filter(function(atracao) {
        return atracao.nome.toLowerCase().includes(pesquisa);
    });

    // Limpa os resultados anteriores
    secaoAtracoes.innerHTML = "<h2>Pontos turísticos</h2>";

    if (pesquisa === "") {
        secaoAtracoes.innerHTML +=
            "<p>Digite o nome de um ponto turístico.</p>";
        return;
    }

    if (resultados.length === 0) {
        secaoAtracoes.innerHTML +=
            "<p>Nenhum ponto turístico encontrado.</p>";
        return;
    }

    // Mostra os resultados encontrados
    resultados.forEach(function(atracao) {
        const artigo = document.createElement("article");

        const titulo = document.createElement("h3");
        titulo.textContent = atracao.nome;

        const descricao = document.createElement("p");
        descricao.textContent = atracao.descricao;

        const link = document.createElement("a");
        link.href = atracao.mapa;
        link.textContent = "Ver localização no mapa";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        artigo.appendChild(titulo);
        artigo.appendChild(descricao);
        artigo.appendChild(link);

        secaoAtracoes.appendChild(artigo);
    });
});

console.log("Explore Aracaju iniciado com sucesso!");
      
