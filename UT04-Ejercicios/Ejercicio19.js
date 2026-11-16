function isEmpty(obj) {
  let salida = false;

  if (Object.keys(obj).length == 0) {
    salida = true;
  }
  return salida;
}

let schedule = {};
console.log(isEmpty(schedule));
schedule["8:30"] = "Hora de levantarse";
console.log(isEmpty(schedule));
