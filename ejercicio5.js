//Filtrar Usuarios por edad

const prompt = require('prompt-sync')();

const usuarios = [
    {nombre:"james",edad:32},
    {nombre:"Luis",edad:28},
    {nombre:"Camilo",edad:35},
    {nombre:"Jhon",edad:30}
]

function filtrarUsuario(usuarios, edadMinima){
    let edadUsuarios = [];

    for(edades of usuarios){
        if(edades.edad >= edadMinima){
            edadUsuarios.push(edades)
        }

    }
    return edadUsuarios;

}

let edadUsuario = parseInt(prompt("Por favor dijete una edad: "));

console.log(filtrarUsuario(usuarios,edadUsuario));
