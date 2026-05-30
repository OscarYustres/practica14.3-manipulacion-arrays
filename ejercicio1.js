// CALCULAR PROPINAS
let totalCuenta = 0;
let porcentaje = 0;
let propina = 0;


function calcularPropina(totalCuenta,porcentaje){


propina = totalCuenta * (porcentaje)/100; 

return (propina + totalCuenta);


}

const prompt = require('prompt-sync')();


totalCuenta = parseFloat(prompt("Valor de la cuenta "));
porcentaje = parseFloat(prompt("Porcentaje de propina "));


console.log("El valor de la cuenta total es: "+calcularPropina(totalCuenta, porcentaje));
