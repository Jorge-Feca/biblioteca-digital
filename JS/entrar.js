//Selecionar o formulário de login
const formularioLogin = document.querySelector("#form-login");

if (formularioLogin) {
    formularioLogin.addEventListener("submit", async function(event) {

        event.preventDefault();

        // Capturar os dados introduzidos
        const email = document.querySelector("#email").value.trim();
        const senha = document.querySelector("#senha").value;

        // Recuperar utilizadores guardados
        const usuarios = JSON.parse(
            localStorage.getItem("usuarios")
        ) || [];

        // Transformar a palavra-passe em hash
        const dados = new TextEncoder().encode(senha);

        const hash = await crypto.subtle.digest("SHA-256", dados);

        const senhaHash = Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");

        // Procurar o utilizador
        const usuarioEncontrado = usuarios.find(usuario =>
            usuario.email === email &&
            usuario.senhaHash === senhaHash
        );

        // Verificar o resultado
        if (usuarioEncontrado) {
            alert("Login realizado com sucesso!");

            window.location.href = "index.html";
        } else {
            alert("E-mail ou palavra-passe incorretos!");
        }

    });
}
