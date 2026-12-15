const DATOS_FORMULARIO =
  '{"campos": [{"label": "Código ciclo","id": "codCiclo", "name": "codCiclo","obligatorio": true}, {"label": "Descripción ciclo","id": "desCiclo","name": "desCiclo","obligatorio": true},{"label": "Observaciones","id": "observaciones","name": "observaciones","obligatorio": false}]}';

const datosFormulario = JSON.parse(DATOS_FORMULARIO);
const datosCampos = datosFormulario.campos;

const formulario = document.querySelector("form");
const boton = formulario.querySelector("button");

for (const campo of datosCampos) {
  const p = document.createElement("p");

  const label = document.createElement("label");
  label.setAttribute("for", campo.id);
  label.textContent = campo.label;

  const input = document.createElement("input");
  input.id = campo.id;
  input.name = campo.name;
  if (campo.obligatorio) {
    input.required = true;
  }

  p.append(label, input);
  boton.before(p);
}
