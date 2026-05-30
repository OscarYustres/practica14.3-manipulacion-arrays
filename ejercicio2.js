// Validar Contraseña

const prompt = require('prompt-sync')();

let contraseña = prompt("Digite su contraseña ");


function verificarContraseña(contraseña){

    if(contraseña.length < 8 ){
        return "Error, Debe tener al menos 8 caracteres";
    }
    
    let caracteres = Array.from(contraseña);

    let numerosTiene = caracteres.some(function(caracter){
        return caracter.trim() !== "" && Number.isInteger(Number(caracter));
    });

    if(!numerosTiene){
        return "Error, La contraseña debe tener al menos un numero";
    }

     let numerosMayuscula = caracteres.some(function(caracter){
        return caracter !== caracter.toLowerCase();
    });

    if(!numerosMayuscula){
        return "Error, La contraseña debe tener al menos una mayúscula";
    }

    return true;

}

let valida = verificarContraseña(contraseña);


console.log(valida);