// Contador de palabras

function contadorPalabras(texto){
    let palabra = texto.split(' ');
    return palabra.length;

}

console.log(contadorPalabras("Hola mundo JS"));
