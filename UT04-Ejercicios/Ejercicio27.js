class Vehiculo {
  constructor(color, marca, modelo, velocidad) {
    this.color = color;
    this.marca = marca;
    this.modelo = modelo;
    this.velocidad = velocidad;
  }

  comenzar() {
    console.log("Encender motor");
  }

  parar() {
    console.log("Apagar motor");
  }

  distanciaMax(con) {
    let distancia = con * this.velocidad;
    console.log(distancia);
  }
}

let vehiculo = new Vehiculo("azul", "audi", "r8", 150);
vehiculo.comenzar();
vehiculo.parar();
vehiculo.distanciaMax(15);

class Coche extends Vehiculo {
  constructor(color, marca, modelo) {
    super(color, marca, modelo, 120);
  }

  parar() {
    console.log("Aparcar");
  }
}

class Avion extends Vehiculo {
  constructor(color, marca, modelo) {
    super(color, marca, modelo, 1000);
  }

  comenzar() {
    console.log("Despegar");
  }

  parar() {
    console.log("Aterrizar");
  }
}

let coche = new Coche("amarillo", "ford", "focus");
let avion = new Avion("blanco", "rayanair", "air");
coche.comenzar();
coche.parar();
coche.distanciaMax(10);
avion.comenzar();
avion.parar();
avion.distanciaMax(2);
