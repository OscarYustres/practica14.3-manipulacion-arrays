//Calcular Promedio de Notas


function calcularPromedio(notas){

let sumaNotas = 0;
for(i=0;i<notas.length;i++){
sumaNotas += notas[i];
}
let promedio = sumaNotas / notas.length;
return Number(promedio.toFixed(2));
}


console.log(calcularPromedio([4.2,3.6,2.9]));
