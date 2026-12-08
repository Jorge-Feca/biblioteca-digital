 
const formularioCadastro = document.querySelector("#form-cadastro");

// Escutar o envio do formulário
formularioCadastro.addEventListener("submit", async function(event) {

    // Impedir o recarregamento da página
    event.preventDefault();

    // Capturar os dados do formulário
    const nome = document.querySelector("#nome").value.trim();

    const email = document.querySelector("#email").value.trim();

    const senha = document.querySelector("#senha").value;

    const confirmarSenha = document.querySelector("#confirmar-senha").value;


    console.log("Formulário enviado!");
    // Verificar se as palavras-passe são iguais
if (senha !== confirmarSenha) {

    alert("As palavras-passe não coincidem!");

    return;
}

alert("Palavras-passe confirmadas!");
// Consultar utilizadores guardados
const usuarios = JSON.parse(
    localStorage.getItem("usuarios")
) || [];

// Verificar se o e-mail já existe
const existe = usuarios.find(
    usuario => usuario.email === email
);

if (existe) {
    alert("Este e-mail já está registado!");
    return;
}

// Transformar a palavra-passe em dados
const dados = new TextEncoder().encode(senha);

// Criar o hash SHA-256
const hash = await crypto.subtle.digest("SHA-256", dados);

// Converter o hash para texto hexadecimal
const senhaHash = Array.from(new Uint8Array(hash))
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
// criar o bjecto do novo utilizador
const novoUsuario={nome: nome, email: email,senhaHash: senhaHash};
     usuarios.push(novoUsuario);
     // guardar no localStorage
     localStorage.setItem("usuarios",
        JSON.stringify(usuarios));
        // Guardar a sessão do utilizador
sessionStorage.setItem("usuarioLogado", email);

// Informar que a conta foi criada
alert("Conta criada com sucesso!");

// Redirecionar para o catálogo
window.location.href = "index.html";
});
