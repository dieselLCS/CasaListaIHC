const btnInicio = document.getElementById("btnInicio");

let tipoCuenta = null;
try {
  tipoCuenta = sessionStorage.getItem("casalista-tipo-cuenta");
} catch (error) {}

if (tipoCuenta === "profesional") {
  btnInicio.href = "../Plataforma - Profesional/Panel.html";
}
