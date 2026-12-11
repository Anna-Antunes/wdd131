const anoAtual = document.querySelector('#anoatual')
let data = new Date();
let ano = new Date().getFullYear();

const fotos = document.querySelector('.fotos')

anoAtual.innerHTML = ano;

const modificacao = document.querySelector('#ultimaModificacao');
modificacao.innerHTML = document.lastModified;

const mainnav = document.querySelector('.navigation')
const hambutton = document.querySelector('#menu');

hambutton.addEventListener('click', () => {
	mainnav.classList.toggle('show');
	hambutton.classList.toggle('show'); 
});



function toggleActive(element){
document.querySelectorAll('button').forEach(link =>{
	link.classList.remove('active')
});
element.classList.add('active');
}
 



const livros = [
    {
        titulo: "Razão e Sensibilidade",
        autor: "Jane Austen",
        genero: "romance",
        imagem: "imagens/sensibilidade.webp"
    }, 

    {
        titulo: "Anne de Green Gables",
        autor: "Lucy Maud Montgomery",
        genero: "romance",
        imagem: "imagens/anne.webp"
    }, 

    {
        titulo: "Sonho de uma noite de verão",
        autor: "William Shakespeare",
        genero: "comédia",
        imagem: "imagens/sonho.webp"
    }, 

    {
        titulo: "Romeu e Julieta",
        autor: "William Shakespeare",
        genero: "tragédia", 
        imagem: "imagens/romeu.webp"
    }, 

    {
        titulo: "Dom Casmurro",
        autor: "Machado de Assis",
        genero: "realismo literário",
        imagem: "imagens/dom.webp"
    }, 

    {
        titulo: "Crepúsculo",
        autor: "Stephenie Meyer",
        genero: "fantasia",
        imagem: "imagens/crepusculo.webp"
    }, 

    {
        titulo: "Amor de redenção",
        autor: "Francine Rivers",
        genero: "romance",
        imagem: "imagens/amor.webp"
    }, 

    {
        titulo: "Extraordinário",
        autor: "R. J. Palacio",
        genero: "romance",
        imagem: "imagens/extraordinario.webp"
    } 

];
if (fotos) {
document.querySelector('#todos').addEventListener('click', () => {
toggleActive(document.querySelector('#todos'))
listaDeLivros(livros)
})

document.querySelector('#comedia').addEventListener('click', () => {
toggleActive(document.querySelector('#comedia'))
listaDeLivros(livros.filter(livro => livro.genero === "comédia"));
})

document.querySelector('#fantasia').addEventListener('click', () => {
toggleActive(document.querySelector('#fantasia'))
listaDeLivros(livros.filter(livro => livro.genero === "fantasia"));
})

document.querySelector('#realismo').addEventListener('click', () => {
toggleActive(document.querySelector('#realismo'))
listaDeLivros(livros.filter(livro => livro.genero === "realismo literário"));
})

document.querySelector('#tragedia').addEventListener('click', () => {
toggleActive(document.querySelector('#tragedia'))
listaDeLivros(livros.filter(livro => livro.genero === "tragédia"));
})

document.querySelector('#romance').addEventListener('click', () => {
toggleActive(document.querySelector('#romance'))
listaDeLivros(livros.filter(livro => livro.genero === "romance"));
})
listaDeLivros(livros);
}

function listaDeLivros(livros) {

fotos.innerHTML = "";

livros.forEach(livro => {
let figure = document.createElement("figure");
figure.classList.add("card");
let figcaption = document.createElement("figcaption");
let autor = document.createElement("p");
let genero = document.createElement("p");
let imagem = document.createElement("img");



figcaption.textContent = livro.titulo;
autor.innerHTML = `<span>Autor:</span> ${livro.autor}`;
genero.innerHTML = `<span>Gênero:</span> ${livro.genero}`;
imagem.setAttribute("src", livro.imagem);
imagem.setAttribute("alt", livro.titulo);
imagem.setAttribute("loading", "lazy")



figure.appendChild(imagem)
figure.appendChild(figcaption)
figure.appendChild(autor)
figure.appendChild(genero)
fotos.appendChild(figure);


});
}

const formulario = document.querySelector(".formulario");

if(formulario)
{
    formulario.addEventListener("submit", (event) => {

    event.preventDefault();

    const reuniaoEscolhida = document.querySelector(
        'input[name="reuniao"]:checked'
    );

    localStorage.clear();

    localStorage.setItem("reuniao", reuniaoEscolhida.value);

    window.location.href = "agradecemos.html";


    });
}



var itemLocalStorage = localStorage.getItem("reuniao");

if(itemLocalStorage !== null)
{

    const livroEscolhido = document.querySelector('#livroescolhido')
    console.log("ENTREI AQUI")

    livroEscolhido.textContent = itemLocalStorage;

}




/*

document.querySelector('#new').addEventListener('click', () => {
toggleActive(document.querySelector('#new'))
listaDeLivros(templos.filter(livros => new Date (templo.consagracao) > new Date("2000-01-01")));
})

document.querySelector('#large').addEventListener('click', () => {
toggleActive(document.querySelector('#large'))
listaDeTemplos(templos.filter(templo => templo.area > 90000));
})

document.querySelector('#small').addEventListener('click', () => {
toggleActive(document.querySelector('#small'))
listaDeTemplos(templos.filter(templo => templo.area < 10000)); */
