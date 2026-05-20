// Actividad: Detectives del error en una página web rural
// Este archivo contiene errores intencionales para practicar depuración inicial.

const registros = [];

const form = document.getElementById("form-registro");

const fechaInput = document.getElementById("fecha");
const lecheInput = document.getElementById("leche-litros");
const maizInput = document.getElementById("maiz-kilos");
const lluviaInput = document.getElementById("lluvia");
const observacionInput = document.getElementById("observacion");

const totalLecheSalida = document.getElementById("total-leche");
const promedioLecheSalida = document.getElementById("promedio-leche");
const totalMaizSalida = document.getElementById("total-maiz");
const promedioMaizSalida = document.getElementById("promedio-maiz");

const resultado = document.getElementById("resultadoResumen");

const tabla = document.getElementById("tabla-registros");
const grafico = document.getElementById("grafico-leche");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const fecha = fechaInput.value.trim();
  const leche = parseFloat(lecheInput.value) || 0;
  const maiz = parseFloat(maizInput.value) || 0;
  const lluvia = parseFloat(lluviaInput.value) || 0;
  const observacion = observacionInput.value.trim();

  if (fecha === "") {
    alert("Debes ingresar el día o la fecha.");
    return;
  }

  registros.push({ fecha, leche, maiz, lluvia, observacion });

  actualizarResumen();
  actualizarTabla();
  actualizarGrafico();

  form.reset();
});

function actualizarResumen() {
  const totalLeche = registros.reduce((acumulado, item) => acumulado + item.leche, 0);
  const totalMaiz = registros.reduce((acumulado, item) => acumulado + item.maiz, 0);
  const promedioLeche = totalLeche / registros.length;
  const promedioMaiz = totalMaiz / registros.length;

  totalLecheSalida.textContent = totalLeche.toFixed(2) + " L";
  promedioLecheSalida.textContent = promedioLeche.toFixed(2) + " L";
  totalMaizSalida.textContent = totalMaiz.toFixed(2) + " kg";
  promedioMaizSalida.textContent = promedioMaiz.toFixed(2) + " kg";

  const alertaLecheBaja = promedioLeche < 25;
  const alertaLluviaAlta = registros.some((item) => item.lluvia >= 20);

  if (alertaLecheBaja && alertaLluviaAlta) {
    resultado.textContent = "Alerta: producción baja y lluvia alta. Revisa las condiciones del día.";
    resultado.className = "resultado critico";
  } else if (alertaLecheBaja) {
    resultado.textContent = "Alerta: la producción de leche está baja.";
    resultado.className = "resultado critico";
  } else if (alertaLluviaAlta) {
    resultado.textContent = "Alerta: lluvia alta. Protege la cosecha.";
    resultado.className = "resultado alerta";
  } else {
    resultado.textContent = "Producción normal. Continúa registrando datos.";
    resultado.className = "resultado";
  }
}

function actualizarTabla() {
  tabla.innerHTML = "";

  registros.forEach((item) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${item.fecha}</td>
      <td>${item.leche.toFixed(2)} L</td>
      <td>${item.maiz.toFixed(2)} kg</td>
      <td>${item.lluvia.toFixed(2)} mm</td>
      <td>${item.observacion}</td>
    `;
    tabla.appendChild(fila);
  });
}

function actualizarGrafico() {
  grafico.innerHTML = "";

  registros.forEach((item) => {
    const barra = document.createElement("div");
    barra.className = "barra";

    const ancho = Math.max(4, item.leche * 2);

    barra.innerHTML = `
      <strong>${item.fecha}: ${item.leche.toFixed(2)} L</strong>
      <span style="width: ${ancho}px"></span>
    `;

    grafico.appendChild(barra);
  });
}
