let intentos;
let maxIntentos = 6;
let numeroSecreto = 0;

function asignarTexto(elemento, mensaje) {
    document.querySelector(elemento).innerHTML = mensaje;
}

function mensajesIniciales() {
    asignarTexto('h1', 'Adivina el número');
    asignarTexto('.texto__parrafo', 'Escribe un número del 1 al 100.'); 
}

function generarNumeroSecreto(numeroMaximo) {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo + 1);
    if (numeroSecreto == numeroGenerado) {
        return generarNumeroSecreto(numeroMaximo)
    } else {
        numeroSecreto = numeroGenerado
        return numeroSecreto;
    }
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('container__input').value);
    if (isNaN(numeroUsuario)){
       asignarTexto('p', 'Debes escribir un número.');
       return;
    }
    if (numeroUsuario === numeroSecreto) {
        asignarTexto('p', `Felicidades! has acertado en ${intentos} ${intentos == 1 ? 'intento' : 'intentos'}.`);
        alternarBotones('reiniciar', 'intentar');

    } else {
        if (numeroUsuario > numeroSecreto) {
            asignarTexto('p', 'El número secreto es menor.');
        } else {
            asignarTexto('p', 'El número secreto es mayor.');
        }
        if (intentos == maxIntentos) {
            asignarTexto('p', `Lo siento, alcanzaste los ${intentos} intentos.`);
            alternarBotones('reiniciar', 'intentar');
        }
    }
    intentos++;
    limpiarCaja();
}

function limpiarCaja() {
    document.getElementById('container__input').value = '';    
}

function condicionesIniciales() {
    // Generar nuevo número secreto
    numeroSecreto = generarNumeroSecreto(100)
    //console.log(numeroSecreto);
    // Limpiar la caja
    limpiarCaja();
    // Mensaje inicial de instrucción
    mensajesIniciales();
    // Reiniciar intentos
    intentos = 1;
    // Habilitar el botón de intentos
    // Deshabilitar el botón de nuevo juego
    alternarBotones('intentar', 'reiniciar');
    
}

function alternarBotones(idBotonParaActivar, idBotonParaDesactivar) {
    document.querySelector(`#${idBotonParaActivar}`).removeAttribute('disabled');
    document.querySelector(`#${idBotonParaDesactivar}`).setAttribute('disabled', 'true');
    
}

condicionesIniciales();
