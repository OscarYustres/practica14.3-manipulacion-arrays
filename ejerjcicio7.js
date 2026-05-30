function retirarDinero(saldo, monto){
if(monto <= saldo){
    let saldoNuevo = saldo - monto;
    console.log(`Su Retiro a sido un Exito. Su nuevo saldo es: $ ${saldoNuevo}`);
    return saldoNuevo;
}else{
    console.log(`Fondos insuficientes. Tu saldo es: $ ${saldo}`);
    return saldo;
}
}

retirarDinero(500,600);

retirarDinero(100,50);