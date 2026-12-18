/*
  En este ejercicio NO se puede usar la propiedad style: el aspecto se cambia solo con clases.

  a) Añade la clase "caro" a las filas cuyo precio sea mayor que 100.
  b) Añade o quita la clase "agotado" según el stock sea 0 o no,
     usando classList.toggle(clase, condicion).
  c) Muestra en el párrafo #resumen cuántos productos son caros.
*/
const campoTabla = document.querySelector("tbody");
const fila = campoTabla.querySelectorAll("tr");

const prodCaros = [];

for (const fila of filas) {
  const precio = fila.querySelector("td:nth-child(2)");
  const stock = fila.querySelector("td:nth-child(3)");
  fila.classList.toggle("caro", precio.textContent > 100);
  fila.classList.toggle("caro", precio.textContent > 100);
}
