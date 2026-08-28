// SENHA

const campoSenha = document.querySelector("#senha");
const olhoSenha = document.querySelector("#olho-senha");

olhoSenha.addEventListener("click", function() {

    if (campoSenha.type === "password") {
        campoSenha.type = "text";
        olhoSenha.classList.remove("fa-eye");
        olhoSenha.classList.add("fa-eye-slash");
    } else {
        campoSenha.type = "password";
        olhoSenha.classList.remove("fa-eye-slash");
        olhoSenha.classList.add("fa-eye");
    }

});

// LOGIN

const formularioLogin = document.querySelector("#form-login");
const campoEmail = document.querySelector("#email");
const mensagemLogin = document.querySelector("#mensagem-login");

formularioLogin.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const email = campoEmail.value.trim();
    const senha = campoSenha.value.trim();

    if (email === "" || senha === "") {
        mensagemLogin.textContent =
            "Preencha todos os campos.";
        mensagemLogin.style.color = "#ff4d4d";
        return;
    }
    if (!email.includes("@")) {
        mensagemLogin.textContent =
            "Digite um e-mail válido.";
        mensagemLogin.style.color = "#ff4d4d";
        return;
    }
    if (senha.length < 6) {
        mensagemLogin.textContent =
            "A senha deve possuir pelo menos 6 caracteres.";
        mensagemLogin.style.color = "#ff4d4d";
        return;
    }

    mensagemLogin.textContent =
        "Login realizado com sucesso!";
    mensagemLogin.style.color = "#65ff8f";
});