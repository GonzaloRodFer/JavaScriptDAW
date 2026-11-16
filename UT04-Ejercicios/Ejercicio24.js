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

  distanciaMax() {
    let tiempo = 15;
    let distancia = tiempo * this.velocidad;
    console.log(distancia);
  }
}

let vehiculo = new Vehiculo("azul", "audi", "r8", 150);
vehiculo.comenzar();
vehiculo.parar();
vehiculo.distanciaMax();

// function Vehiculo(color, marca, modelo, velocidad) {
//   this.color = color;
//   this.marca = marca;
//   this.modelo = modelo;
//   this.velocidad = velocidad;

//   this.comenzar = function () {
//     console.log("Encender motor");
//   };

//   this.parar = function () {
//     console.log("Apagar motor");
//   };

//   this.distanciaMax = function () {
//     let tiempo = 15;
//     let distancia = tiempo * this.velocidad;
//     console.log(distancia);
//   };
// }

// let vehiculo = new Vehiculo("azul", "audi", "r8", 150);
// vehiculo.comenzar();
// vehiculo.parar();
// vehiculo.distanciaMax();
