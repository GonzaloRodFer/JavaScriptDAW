let user = {
  nombre: "John",
  years: 30,
};

let { nombre, years: age, isAdmin = false } = user;

console.log(nombre);
console.log(age);
console.log(isAdmin);
