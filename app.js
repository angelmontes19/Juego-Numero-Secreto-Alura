let numeroSecreto;
let intentos;
let numerosSorteados = [];
let numeroMaximo = 10;
console.log(numeroSecreto);
function asignarTexto(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto; 
    return;
}

function verificarIntento(){
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    if(numeroUsuario === numeroSecreto){
        asignarTexto('p', `Acertaste el número secreto en ${intentos} ${(intentos===1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else{
        if(numeroSecreto < numeroUsuario){
            asignarTexto('p', 'El número es menor, vuelve a intentar');
        }
        else{
            asignarTexto('p', 'El número es mayor, vuelve a intentar');
        }
    }
    intentos++;
    limpiarCaja();
    return;
}

function condicionesIniciales(){
    asignarTexto('h1', 'Juego del número secreto');
    asignarTexto('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos=1;
}
function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}
function reiniciarJuego(){
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}
function generarNumeroSecreto() {
    numeroSecreto = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroSecreto);
    console.log(numerosSorteados);
    if(numerosSorteados.length == numeroMaximo){
        asignarTexto('p', 'Ya se sortearon todos los números posibles');
    }
    else{

        if(numerosSorteados.includes(numeroSecreto)){
            return generarNumeroSecreto();
        }
        else{
            numerosSorteados.push(numeroSecreto);
            return numeroSecreto;
        }
    }
}

condicionesIniciales();



