function numeros(...num) {
  let numero = {
    numMax: Math.max(...num),
    numMin: Math.min(...num),
  };
  return numero;
}
