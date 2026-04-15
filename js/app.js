let nomeAmigo = document.getElementById('nome-amigo');
let listaAmigos = document.getElementById('lista-amigos');
let listaSorteio = document.getElementById('lista-sorteio');
let arrayNomes = [];

function adicionar () {
     
    if (nomeAmigo.value === '') {
        alert('Inserir um nome');
        return
    } 
    
    if (arrayNomes.includes(nomeAmigo.value)) {
        alert('Nome já adicionado');
        return;
    }

    arrayNomes.push(nomeAmigo.value);
    listaAmigos.innerHTML = arrayNomes.join(', ');

}

function sortear() {

    if (arrayNomes.length < 4) {
        alert('Adicionar pelo menos 4 nomes');
        return;
    }

    let nomes = arrayNomes.slice();
    embaralharNomes(nomes);

    listaAmigos.innerHTML = arrayNomes.length = [];
    listaSorteio.innerHTML = "";

    for (let i = 0; i < nomes.length; i++) {
        let atual = nomes[i];
        let proximo = nomes[(i + 1) % nomes.length];

        listaSorteio.innerHTML += `${proximo} -> ${atual} <br>`;
    }
}

function reiniciar () {
    nomeAmigo.value = '';
    listaSorteio.innerHTML = '';
    listaAmigos.innerHTML = arrayNomes.length = [];
}

function embaralharNomes(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
