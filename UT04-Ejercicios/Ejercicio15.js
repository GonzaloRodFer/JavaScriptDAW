function cosa(cadena) {
  let vari = Array.from(cadena);

  clearInterval.sort((a, b) => a.localeCompare(b));
  let resultado = vari.join("");
  return resultado.trim();
}
