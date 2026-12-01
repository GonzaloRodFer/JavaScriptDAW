function datosPublicos(usuario) {
  let { password, email, ...datos } = usuario;
  return datos;
}
// COMPROBACIÓN
{
  const usuarioPrueba = {
    login: "lmartin",
    password: "1234",
    email: "l@educa.jcyl.es",
    rol: "alumno",
  };
  const publico = datosPublicos(usuarioPrueba);
  console.log(
    publico &&
      Object.keys(publico).join() === "login,rol" &&
      usuarioPrueba.password === "1234"
      ? "OK "
      : "MAL",
    "Ejercicio 3"
  );
}
const usuarioPrueba = {
  login: "lmartin",
  password: "1234",
  email: "l@educa.jcyl.es",
  rol: "alumno",
};
console.log(datosPublicos(usuarioPrueba));
