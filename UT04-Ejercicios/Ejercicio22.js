let cuenta = {
  titular: "Alex",
  saldo: 0,
  ingresar(cantidad) {
    this.saldo += cantidad;
    return `Ingreso realizado con éxito. Nuevo saldo: ${this.saldo}€`;
  },
  extraer(cantidad) {
    if (cantidad > this.saldo) {
      return `Operación cancelada: Saldo insuficiente. Saldo actual: ${this.saldo}€`;
    }

    this.saldo -= cantidad;
    return `Retiro realizado con éxito. Nuevo saldo: ${this.saldo}€`;
  },
  informar() {
    return "Titular: " + this.titular + ", Saldo: " + this.saldo + "€";
  },
};

console.log(cuenta.informar());
console.log(cuenta.ingresar(100));
console.log(cuenta.extraer(30));
console.log(cuenta.extraer(80));
console.log(cuenta.ingresar(20));
console.log(cuenta.informar());
