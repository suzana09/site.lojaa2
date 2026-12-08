
let quantidade = 0;

const botoes = document.querySelectorAll(".comprar");
const contador = document.querySelector("#quantidade");

botoes.forEach(function(botao) {

    botao.addEventListener("click", function() {

        quantidade++;

        contador.textContent = quantidade;

        alert("Produto adicionado ao carrinho!");

    });

});
