// BANNER
const imagensBanner = document.querySelectorAll(".banner-img");
let imagemAtual = 0;

setInterval(() => {
    imagensBanner[imagemAtual].classList.remove("ativo");
    imagemAtual++;
    if (imagemAtual >= imagensBanner.length) {
        imagemAtual = 0;
    }
    imagensBanner[imagemAtual].classList.add("ativo");
}, 3000);

// MENSAGEM DE PRODUTO ADICIONADO
const botoesComprar = document.querySelectorAll(".botao-comprar");
const mensagemCarrinho = document.querySelector("#mensagem-carrinho");

botoesComprar.forEach(function(botao) {
    botao.addEventListener("click", function() {
        mensagemCarrinho.classList.add("aparecer");
        setTimeout(function() {
            mensagemCarrinho.classList.remove("aparecer");
        }, 2000);
    });
});