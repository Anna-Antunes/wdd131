const anoAtual = document.querySelector('#anoatual')
let data = new Date();
let ano = new Date().getFullYear();

const fotos = document.querySelector('.fotos')

anoAtual.innerHTML = ano;

const modificacao = document.querySelector('#ultimaModificacao');
modificacao.innerHTML = document.lastModified;
