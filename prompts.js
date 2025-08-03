let numeroMaximoPosible = 100;
let numeroSecreto = Math.floor(Math.random() * numeroMaximoPosible) + 1;
let numeroUsuario = 0;
let intentos = 1;
let maxIntentos = 6;
console.log(numeroSecreto)

while (numeroUsuario !== numeroSecreto) {
    numeroUsuario = parseInt(prompt(`Escribe un número entre 1 y ${numeroMaximoPosible}`));

    if(numeroUsuario === numeroSecreto) {
        alert(`Acertaste, el número es ${numeroSecreto}. Lo hiciste en ${intentos} ${intentos == 1 ? "intento" : "intentos"}`);
    } else {
        if (numeroUsuario < numeroSecreto) {
            alert('El número secreto es mayor');
        } else if (numeroUsuario > numeroSecreto) {
            alert('El número secreto es menor');
        }
        intentos++;
        if (intentos > maxIntentos) {
            alert(`Llegaste al número máximo de ${maxIntentos} intentos posibles`);
            break;
        }
    }
}