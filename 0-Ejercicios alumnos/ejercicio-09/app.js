const productos = [
  { id: 1, nombre: "Manzana", categoria: "fruta" },
  { id: 2, nombre: "Lechuga", categoria: "verdura" },
  { id: 3, nombre: "Plátano", categoria: "fruta" },
  { id: 4, nombre: "Zanahoria", categoria: "verdura" },
  { id: 5, nombre: "Queso", categoria: "lácteo" },
  { id: 6, nombre: "Naranja", categoria: "fruta" },
];

/*
  a) Crea una tarjeta por cada producto dentro del div#tarjetas:
       <div class="tarjeta" data-id="..." data-categoria="...">nombre</div>
     Usa dataset para crear los atributos data-*.

  b) Escribe la función mostrarCategoria(categoria), que deja visibles solo
     las tarjetas de esa categoría (lee dataset.categoria y usa la propiedad hidden).

  c) Pruébala en la consola: mostrarCategoria("fruta");
*/
//a)
let elemnetos = document.getElementById("tarjetas");
for (const producto of productos) {
  let tarjeta = document.createElement("div");
  tarjeta.dataset.id = producto.id;
  tarjeta.dataset.nombre = producto.nombre;
  tarjeta.dataset.categoria = producto.categoria;
  tarjeta.textContent = producto.nombre;
  tarjeta.classList.add("tarjeta");
  elemnetos.append(tarjeta);
}
//b)
function mostrarCategoria(categoria) {
  let tarjetas = elemnetos.querySelectorAll("div.tarjeta");
  for (const tarjeta of tarjetas) {
    if (tarjeta.dataset.categoria !== categoria) {
      tarjeta.hidden = true;
    } else {
      tarjeta.hidden = false;
    }
  }
}
//c)
mostrarCategoria("fruta");
