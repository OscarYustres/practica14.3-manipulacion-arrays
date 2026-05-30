// Buscar Producto En Inventario
const inventario = [
    {nombre:"camisa", precio:20},
    {nombre:"pantalon", precio:50}
]


function buscarProducto(nombre,inventario){

    for(let producto of inventario ){
        if(producto.nombre.toLowerCase() === nombre.toLowerCase()){
            return producto;
        }else{
            return null;
        }

    }
    // return null;


}

console.log(buscarProducto("camisa",inventario));
console.log(buscarProducto("PANTALON",inventario));
