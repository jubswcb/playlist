let playlist = [];

function adicionar(){
    const música = prompt("Digite o nome da música:");
playlist.push(música);
console.log(playlist);
}

function listar(){
    if (playlist.length == 0) {
        alert("Não possui músicas adicionadas!");
        return;
    }

    alert("Músicas encontradas:\n" + playlist.join("\n"));

}

function buscar(){
    const música = prompt("Digite a música que está buscando:")
    let encontrou = false;
    let músicaBusca = [];

    for(let i = 0; i < playlist.length; i++){
        let músicaNaLista = playlist[i];
        if (músicaNaLista.includes(música)) {
            músicaBusca.push(músicaNaLista);
            encontrou = true;
        }
    }

    if (encontrou == true) {
        alert("Músicas encontradas: \n" + músicaBusca.join("\n"));
    }else{
        alert("Nenhuma música encontrada!");
    }
}

function total() {
    alert("Total de músicas: " + playlist.length);
}