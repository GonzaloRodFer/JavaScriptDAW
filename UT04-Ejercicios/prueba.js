let libros = { titulo: "Dune", autor: "Herbert", anio: 1965 };
let { titulo: nombre, paginas: paginas = 300, ...otros } = libros;
console.log(nombre);
console.log(paginas);
console.log(otros);
