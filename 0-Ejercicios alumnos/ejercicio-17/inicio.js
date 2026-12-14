const DATOS_FORMULARIO =
  '{"campos": [{"label": "Código ciclo","id": "codCiclo", "name": "codCiclo","obligatorio": true}, {"label": "Descripción ciclo","id": "desCiclo","name": "desCiclo","obligatorio": true},{"label": "Observaciones","id": "observaciones","name": "observaciones","obligatorio": false}]}';
const formulario = document.createElement("form");
const datosFormulario = JSON.parse(DATOS_FORMULARIO);
let datosCampos = datosFormulario.campos;
