const anoAtual = document.querySelector('#anoatual')
let data = new Date();
let ano = new Date().getFullYear();

anoAtual.innerHTML = ano;

const modificacao = document.querySelector('#ultimaModificacao');
modificacao.innerHTML = document.lastModified;

let contador = localStorage.getItem("avaliacoes");

if (contador === null) {
    contador = 0;
}

contador++;

localStorage.setItem("avaliacoes", contador); 

document.querySelector("#contador").textContent = contador;