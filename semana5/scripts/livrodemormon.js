const input = document.querySelector('#capfav')
const botaoadd = document.querySelector('#botaoadd')
const list = document.querySelector('ul')
const botaoExcluir = document.createElement('button');

function obterListadeCapitulos(){
return JSON.parse(localStorage.getItem('minhaListaFavoritosLDM'));
}

let arrayCapitulos = obterListadeCapitulos() || [];

function definirListaDeCapitulos() {
    localStorage.setItem('minhaListaFavoritosLDM', JSON.stringify(arrayCapitulos));
}

function excluirCapitulo(capitulo) {
  capitulo = capitulo.slice(0, capitulo.length - 1);
  arrayCapitulos = arrayCapitulos.filter(item => item !== capitulo);
  definirListaDeCapitulos();
}



botaoadd.addEventListener('click', function() {
    // Código a ser executado quando o elemento for clicado
    if(input.value.trim() === '') {
    input.focus()
    }
    else{
    exibirLista(input.value)
    arrayCapitulos.push(input.value)
    definirListaDeCapitulos()
    input.value = ''; 
    input.focus(); 
    }

});


function exibirLista(item){
    const li = document.createElement('li');
    const botaoExcluir = document.createElement('button');
    li.textContent = item;
    botaoExcluir.textContent = '❌'
    li.append(botaoExcluir)
    list.append(li);
    botaoExcluir.addEventListener('click', function () {
    excluirCapitulo(li.textContent);
    list.removeChild(li);
    input.focus();  
}
)
    }

                 
arrayCapitulos.forEach(capitulo=> {
  exibirLista(capitulo);
});

    //TESTE 
/*function nomeCompleto(nome, sobrenome) {
  return `${nome} ${sobrenome}`;

}

let nome = nomeCompleto('Antonia', 'Francesca')
console.log(nome)*/


let notas = [100, 72, 83, 94, 88, 87];
let acumulador = 0;
let count = 0;
notas.forEach(nota => {
 if (nota > 87) {
 acumulador += nota;
 count ++;
 }
});
if ( count > 0 ) {
 console.log(acumulador/count); 
} else {
 console.log("Nenhuma nota informada.");
}

