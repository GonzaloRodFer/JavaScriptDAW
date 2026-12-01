function ficha({ nombre, ciudad = "Burgos", email }) {
  return `${nombre} (${ciudad}) - ${email}`;
}
// COMPROBACIÓN
{
  console.log(
    ficha({ nombre: "Leo", ciudad: "Soria", email: "leo@educa.jcyl.es" }) ===
      "Leo (Soria) - leo@educa.jcyl.es" &&
      ficha({ nombre: "Ana", email: "ana@educa.jcyl.es" }) ===
        "Ana (Burgos) - ana@educa.jcyl.es"
      ? "OK "
      : "MAL",
    "Ejercicio 2"
  );
}
console.log(
  ficha({ nombre: "Leo", ciudad: "Soria", email: "leo@educa.jcyl.es" })
);
