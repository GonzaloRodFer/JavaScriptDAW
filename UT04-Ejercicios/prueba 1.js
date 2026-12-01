function partesFecha(texto) {
  let partesFecha = texto.split("-");
  let [anio, mes, dia] = partesFecha;
  return `{anio: ${anio}, mes: ${mes}, dia: ${dia}}`;
}
console.log(partesFecha("2026-11-24"));
