

const livroSelecionado = sessionStorage.getItem("livroSelecionado");
console.log(sessionStorage.getItem(livroSelecionado));


const campoLivro = document.querySelector("#livro");

campoLivro.value = livroSelecionado || "Nenhum livro selecionado";