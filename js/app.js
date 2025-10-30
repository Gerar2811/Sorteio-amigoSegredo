 let listaAmigos=[];

function adicionar(){

    let entradaAmigo = document.getElementById('nome-amigo').value;
    if (entradaAmigo==''){
        alert('Ingrese o nome do partcipante');
        return;
    }else{

    if(listaAmigos.includes(entradaAmigo)){
        alert(`${entradaAmigo} ja está participando!`)
        return;
    }else{
    listaAmigos.push(entradaAmigo);
    let mostrarAmigos= document.getElementById('lista-amigos').innerHTML= `${listaAmigos}`;
    document.getElementById('nome-amigo').value = "";
    }
}
}

function sortear(){
        if(listaAmigos.length>=4){
        embaralha(listaAmigos);

        let listaSorteio= document.getElementById('lista-sorteio');

        for(let i =0; i < listaAmigos.length; i++){

            if (i == listaAmigos.length -1){
            listaSorteio.innerHTML= listaSorteio.innerHTML + listaAmigos[i] + '---' + listaAmigos[0] + '<br>' ;
            }else{

            listaSorteio.innerHTML= listaSorteio.innerHTML + listaAmigos[i] + '---' + listaAmigos[i+1] + '<br>' ;
            }    
        }
    }else{

        alert('Adicione pelo menos 4 participantes!');
    }
    
}
function reiniciar(){
    document.getElementById('lista-amigos').innerHTML= "";
    document.getElementById('lista-sorteio').innerHTML="";

}

function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}