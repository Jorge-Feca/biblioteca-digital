/* ==========================================================
   LIVROS DA BIBLIOTECA DIGITAL HUAMBO
   Este é o ÚNICO lugar onde os livros ficam guardados.
   O index.html e o catalogo.html usam este mesmo arquivo.
   Os 8 primeiros são os seus livros originais (com capa);
   depois deles vêm os livros de exemplo.
   ========================================================== */

const livros=[
     {titulo: "Explorando o Cosmos-A jornada de um Astronauta", autor: "Joseph A. Masterson",  categoria: "Ciência", capa: "comos.jpeg", disponivel: false },
     {titulo: "Alma Gémea", autor: "Maryanne Colt",  categoria: "Romance", capa: "alma gemea.jpeg", disponivel: true },
     {titulo: "Descança em Deus", autor: "Joanna Weaver",  categoria: "Religião", capa: "descanca.jpeg", disponivel: false },
     {titulo: "Está Chovendo Estrelas", autor: "Ana Santos",  categoria: "Romance", capa: "estrelas.jpeg", disponivel: true },
     {titulo: "Grandes Palavras,Pequenas Ações", autor: "Joana Santos",  categoria: "Biografia", capa: "grandesP.jpeg", disponivel: true },
     {titulo: "O Sussurro Atrás da Porta", autor: "Tim Castro",  categoria: "Terror", capa: "o sussurro.jpeg", disponivel: true },
     {titulo: "Orei por você", autor: "Kell Carvalho",  categoria: "Romance", capa: "orei por vc.jpeg", disponivel: false },
     {titulo: "Como interpretar Sonhos e visões", autor: "Perry Stone",  categoria: "Religião", capa: "sonhos.jpeg", disponivel: true},

     /* ---- Livros de exemplo (sem capa: usam a imagem padrão) ---- */
     {titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", categoria: "Fantasia", disponivel: true },
     {titulo: "O Hobbit", autor: "J.R.R. Tolkien", categoria: "Fantasia", disponivel: true },
     {titulo: "O Nome do Vento", autor: "Patrick Rothfuss", categoria: "Fantasia", disponivel: true },
     {titulo: "Dom Quixote", autor: "Miguel de Cervantes", categoria: "Clássicos", disponivel: false },
     {titulo: "Os Lusíadas", autor: "Luís de Camões", categoria: "Clássicos", disponivel: true },
     {titulo: "Dom Casmurro", autor: "Machado de Assis", categoria: "Clássicos", disponivel: true },
     {titulo: "Duna", autor: "Frank Herbert", categoria: "Ficção científica", disponivel: false },
     {titulo: "Fundação", autor: "Isaac Asimov", categoria: "Ficção científica", disponivel: true },
     {titulo: "1984", autor: "George Orwell", categoria: "Ficção científica", disponivel: true },
     {titulo: "Enciclopédia Universal", autor: "Vários autores", categoria: "Enciclopédia", disponivel: true },
     {titulo: "Atlas Geográfico Mundial", autor: "Vários autores", categoria: "Enciclopédia", disponivel: false },
     {titulo: "Moderna Gramática Portuguesa", autor: "Evanildo Bechara", categoria: "Linguagem", disponivel: true },
     {titulo: "Dicionário da Língua Portuguesa", autor: "Antônio Houaiss", categoria: "Linguagem", disponivel: false }
];

/* Transforma "Ficção científica" em "ficcao-cientifica": minúsculas,
   sem acentos e com hífen no lugar do espaço. O CSS das pílulas do
   catálogo usa esse nome para decidir quais livros esconder. */
function nomeInterno(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-");
}

function criarCartao(livro) {
  const classeStatus = livro.disponivel ? "disponivel" : "indisponivel";
  const textoStatus = livro.disponivel ? "Disponível" : "Indisponível";

  /* Se o livro não tiver capa, usa a imagem padrão. */
  const caminhoCapa = livro.capa ? "imagens/livros/" + livro.capa : "imagens/books.png";

  return `

    <article class="livro ${classeStatus}" data-titulo="${livro.titulo}" data-categoria="${nomeInterno(livro.categoria)}">

      <img class="livro-capa" src="${caminhoCapa}"
           alt="Capa do livro ${livro.titulo}" data-titulo="${livro.titulo}">
      <div class="livro-info">
        <h3 class="livro-titulo">${livro.titulo}</h3>
        <p class="livro-autor">${livro.autor}</p>
        <span class="livro-categoria">${livro.categoria}</span>
        <span class="livro-status ${classeStatus}">${textoStatus}</span>
      </div>
    </article>
  `;
}

function mostrarLivros(lista) {
  const container = document.getElementById("lista-livros");
  let html = "";

  lista.forEach(function (livro) {
    html += criarCartao(livro);
  });

  container.innerHTML = html;
}

/* Se a caixa tiver data-limite="8" no HTML (como no index.html),
   mostra só os 8 primeiros; sem data-limite (catalogo.html), mostra todos. */
const listaLivros = document.querySelector("#lista-livros");

if (listaLivros) {
  const limite = Number(listaLivros.dataset.limite) || livros.length;
  mostrarLivros(livros.slice(0, limite));

  /* Clicar em qualquer parte do cartão guarda o título e abre o pedido.
     Juntei aqui os dois ouvintes de clique que você tinha. */
  listaLivros.addEventListener("click", function (event) {
    const cartao = event.target.closest(".livro");
    if (!cartao) return;

    sessionStorage.setItem("livroSelecionado", cartao.dataset.titulo);
    window.location.href = "pedido.html";
  });
}

/* Sugestões da barra de pesquisa: só roda no catalogo.html,
   que tem <datalist id="titulos">. */
const sugestoes = document.getElementById("titulos");
if (sugestoes) {
  livros.forEach(function (livro) {
    const opcao = document.createElement("option");
    opcao.value = livro.titulo;
    sugestoes.appendChild(opcao);
  });
}
