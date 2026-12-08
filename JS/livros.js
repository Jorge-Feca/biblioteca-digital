const livros=[
     {titulo: "Explorando o Cosmos-A jornada de um Astronauta", autor: "Joseph A. Masterson",  categoria: "Ciência", capa: "comos.jpeg", disponivel: false },
     {titulo: "Alma Gémea", autor: "Maryanne Colt",  categoria: "Romance", capa: "alma gemea.jpeg", disponivel: true },
      {titulo: "Descança em Deus", autor: "Joanna Weaver",  categoria: "Religião", capa: "descanca.jpeg", disponivel: false },
      {titulo: "Está Chovendo Estrelas", autor: "Ana Santos",  categoria: "Romance", capa: "estrelas.jpeg", disponivel: true },
      {titulo: "Grandes Palavras,Pequenas Ações", autor: "Joana Santos",  categoria: "Biografia", capa: "grandesP.jpeg", disponivel: true },
      {titulo: "O Sussurro Atrás da Porta", autor: "Tim Castro",  categoria: "Terror", capa: "o sussurro.jpeg", disponivel: true },
      {titulo: "Orei por você", autor: "Kell Carvalho",  categoria: "Romance", capa: "orei por vc.jpeg", disponivel: false },
      {titulo: "Como interpretar Sonhos e visões", autor: "Perry Stone",  categoria: "Religião", capa: "sonhos.jpeg", disponivel: true},



];
function criarCartao(livro) {
  const classeStatus = livro.disponivel ? "disponivel" : "indisponivel";
  const textoStatus = livro.disponivel ? "Disponível" : "Indisponível";
 
  return `
  
    <article class="livro ${classeStatus}" data-titulo="${livro.titulo}">
    
      <img class="livro-capa" src="imagens/livros/${livro.capa}"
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
mostrarLivros(livros);
document.querySelectorAll(".livro").forEach(cartao => {

    cartao.addEventListener("click", function() {

        const titulo = cartao.dataset.titulo;

        sessionStorage.setItem("livroSelecionado", titulo);

        window.location.href = "pedido.html";

    });

});
const listaLivros = document.querySelector("#lista-livros");

listaLivros.addEventListener("click", function(event) {

    if (event.target.classList.contains("livro-capa")) {

        const titulo = event.target.dataset.titulo;

        sessionStorage.setItem("livroSelecionado", titulo);

        window.location.href = "pedido.html";

    }

});