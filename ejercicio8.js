// Cambio de Moneda

function convertirMoneda(monto, monedaDestiono){
    const usdTasa = 4500;
    const eurTasa = 5000;

    if(monedaDestiono === "USD"){
        let resultado = monto / usdTasa;
        console.log(`${monto} COP equivalen a ${resultado} USD`);
        return resultado;
    }else if(monedaDestiono === "EUR"){
        let resultado = monto / eurTasa;
        console.log(`${monto} COP equivalen a ${resultado} EUR`);
        
    }else{
        console.log("Moneda no valida");
        return null;
    }
}


convertirMoneda(500000, "USD");
convertirMoneda(500000, "EUR");