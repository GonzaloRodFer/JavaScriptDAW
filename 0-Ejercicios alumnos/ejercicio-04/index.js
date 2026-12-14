//Apartado a
const elemento = document.getElementById("prueba");
if (elemento.nodeType === 8) {
  console.log("Comentario");
} else if (elemento.nodeType === 1) {
  console.log("Elemento HTML");
}

const elemento2 = document.getElementById("prueba");
switch (elemento.nodeName) {
  case "INPUT":
    console.log("Es un input");
    break;
  case "LABEL":
    console.log("Es un label");
    break;
  case "BUTTON":
    console.log("Es un button");
    break;
}

//Apartado b
//1.
//No es correcto con el textContent porque no identifica las etiquetas.
elemento.textContent = "Hola" + "<br>";
//Opción correcta
elemento.innerHTML = "Hola<br>";
//2.
//Interpreta el texto como HTML y al no haber una url correcta devuelve el error.
div.innerHTML = '<img src="x" onerror="alert(1)">';
//Interpreta el texto como una cadena de texto y la devuelve tal cual.
div.textContent = '<img src="x" onerror="alert(1)">';
//Apartado c
const frase = `${elemento.textContent} es una distribución de ${elemento.parentElement.id}`;
