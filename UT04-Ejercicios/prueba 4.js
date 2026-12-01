function actualizar(producto, cambios) {
  let nuevo = { ...producto, ...cambios };
  return nuevo;
}
const productoPrueba = { nombre: "teclado", precio: 25, stock: 4 };
const nuevo = actualizar(productoPrueba, { precio: 20, stock: 0 });
console.log(actualizar(productoPrueba, nuevo));
