let salaries = {
  John: 100,
  Pete: 300,
  Mary: 250,
};
let nombreMax = "";
let salarioMax = 0;

function topSalary(salaries) {
  if (salaries === null) {
    return null;
  }
  for (let [nombre, salario] of Object.entries(salaries)) {
    if (salarioMax < salario) {
      salarioMax = salario;
      nombreMax = nombre;
    }
  }
  return nombreMax;
}

console.log(topSalary(salaries));
console.log(topSalary());
