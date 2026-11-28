function prepararIconos(raiz) {
  raiz.querySelectorAll(".icono-slot img").forEach((img) => {
    const slot = img.parentElement;
    slot.dataset.archivo = img.getAttribute("src").split("/").pop();

    const marcarVacio = () => slot.classList.add("vacio");
    if (img.complete && img.naturalWidth === 0) marcarVacio();
    img.addEventListener("error", marcarVacio);
    img.addEventListener("load", () => slot.classList.remove("vacio"));
  });
}

prepararIconos(document);

const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");

function toggleMenu(abrir) {
  profileMenu.hidden = !abrir;
  profileBtn.setAttribute("aria-expanded", String(abrir));
}

profileBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleMenu(profileMenu.hidden);
});

document.addEventListener("click", (e) => {
  if (!profileMenu.hidden && !profileMenu.contains(e.target)) toggleMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !profileMenu.hidden) {
    toggleMenu(false);
    profileBtn.focus();
  }
});

const toast = document.getElementById("toast");
const toastTexto = document.getElementById("toastTexto");
const toastAccion = document.getElementById("toastAccion");
let temporizadorToast;
let accionToast = null;

function avisar(texto, accion) {
  toastTexto.textContent = texto;
  accionToast = accion || null;
  toastAccion.hidden = !accion;
  toast.hidden = false;
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => {
    toast.hidden = true;
    accionToast = null;
  }, accion ? 6000 : 2600);
}

toastAccion.addEventListener("click", () => {
  if (accionToast) accionToast();
  toast.hidden = true;
  accionToast = null;
});

function crearElemento(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function icono(archivo, clase) {
  const slot = crearElemento("span", "icono-slot " + clase);
  const img = document.createElement("img");
  img.src = "assets/iconos/" + archivo;
  img.alt = "";
  slot.appendChild(img);
  return slot;
}

function soles(monto) {
  return `S/ ${Number(monto).toFixed(2)}`;
}

const ICONOS_TIPO = {
  "limpieza general": "IconoLimpiezaGeneral.png",
  "limpieza profunda": "IconoLimpiezaProfunda.png",
  "limpieza de alfombras": "IconoLimpiezaAlfombras.png",
  "limpieza robotizada": "IconoLimpiezaRobotizada.png",
  "reparacion de fugas": "IconoReparacionFugas.png",
  "instalacion de griferia": "IconoInstalacionGriferia.png",
  "desatoro de tuberias": "IconoDesatoroTuberias.png",
  "instalacion sanitaria": "IconoInstalacionSanitaria.png",
  otros: "IconoOtros.png",
};

const ICONOS_PAGO = {
  Yape: "IconoYape.png",
  Tarjeta: "IconoTarjeta.png",
  Efectivo: "IconoEfectivo.png",
  Transferencia: "IconoTransferencia.png",
};

const normalizar = (texto) =>
  texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

const SOLICITUDES = [
  {
    id: "s-fugas",
    titulo: "Reparación de fugas",
    lugar: "Cisterna",
    icono: "IconoReparacionFugas.png",
    fecha: "30 nov. 2026",
    hora: "4:00 p. m.",
    precio: 80,
    pago: "Yape",
    propuestas: [
      {
        id: "p-carlos",
        nombre: "Carlos Mendoza",
        calificacion: 4.7,
        servicios: 156,
        precio: 80,
        motivo: "",
        mensaje: "Puedo ir a la hora que indicaste y llevo los repuestos.",
        experiencia: "8 años de experiencia",
        distancia: "A 1.2 km de tu casa",
      },
      {
        id: "p-luis",
        nombre: "Luis Ramírez",
        calificacion: 4.6,
        servicios: 584,
        precio: 95,
        motivo: "Necesito materiales adicionales",
        mensaje: "Incluye el cambio de la llave de la cisterna.",
        experiencia: "12 años de experiencia",
        distancia: "A 2.5 km de tu casa",
      },
      {
        id: "p-job",
        nombre: "Job Castañeda",
        calificacion: 4.9,
        servicios: 126,
        precio: 90,
        motivo: "Por el horario solicitado",
        mensaje: "A las 4:00 p. m. vengo de otro servicio; puedo llegar puntual.",
        experiencia: "5 años de experiencia",
        distancia: "A 3.1 km de tu casa",
      },
    ],
  },
  {
    id: "s-limpieza",
    titulo: "Limpieza profunda",
    lugar: "Limpieza",
    icono: "IconoLimpiezaProfunda.png",
    fecha: "2 dic. 2026",
    hora: "11:00 a. m.",
    precio: 150,
    pago: "Tarjeta",
    propuestas: [],
  },
];

const HISTORIAL = [
  {
    id: "h-griferia",
    titulo: "Instalación de grifería",
    lugar: "Casa/Oficina",
    icono: "IconoInstalacionGriferia.png",
    fecha: "1 dic. 2026",
    hora: "10:00 a. m.",
    estado: "proceso",
    pago: "Yape",
    precio: 120,
    profesional: "Carlos Mendoza",
    direccion: "Av. Primavera 123, Santiago de Surco",
    codigo: "8425 - 1736",
  },
  {
    id: "h-desatoro",
    titulo: "Desatoro de tuberías",
    lugar: "Casa/Oficina",
    icono: "IconoDesatoroTuberias.png",
    fecha: "20 nov. 2026",
    hora: "10:00 a. m.",
    estado: "finalizado",
    pago: "Efectivo",
    precio: 67,
    profesional: "Luis Ramírez",
    direccion: "Av. Primavera 123, Santiago de Surco",
  },
  {
    id: "h-robotizada",
    titulo: "Limpieza Robotizada",
    lugar: "Limpieza",
    icono: "IconoLimpiezaRobotizada.png",
    fecha: "12 nov. 2026",
    hora: "4:00 p. m.",
    estado: "cancelado",
    pago: "Tarjeta",
    precio: 86,
    profesional: "Equipo de drones CasaLista",
    direccion: "Av. Primavera 123, Santiago de Surco",
  },
];

const ESTADOS = {
  busqueda: { texto: "En búsqueda", clase: "estado-busqueda" },
  proceso: { texto: "En proceso", clase: "estado-proceso" },
  finalizado: { texto: "Finalizado", clase: "estado-finalizado" },
  cancelado: { texto: "Cancelado", clase: "estado-cancelado" },
};

const CLAVE_ESTADO = "casalista-mis-solicitudes";

function leerEstado() {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE_ESTADO)) || { rechazadas: [], aceptadas: [] };
  } catch (e) {
    return { rechazadas: [], aceptadas: [] };
  }
}

function guardarEstado() {
  try {
    sessionStorage.setItem(CLAVE_ESTADO, JSON.stringify(estado));
  } catch (e) {}
}

function leerLocal(clave) {
  try {
    return JSON.parse(localStorage.getItem(clave));
  } catch (e) {
    return null;
  }
}

function solicitudPublicada() {
  const servicio = leerLocal("casalista-servicio");
  const negociacion = leerLocal("casalista-negociacion");
  if (!servicio || !negociacion) return null;
  const fecha = leerLocal("casalista-fecha-ubicacion") || {};

  return {
    id: "s-publicada",
    titulo: servicio.tipo,
    lugar: servicio.categoria,
    icono: ICONOS_TIPO[normalizar(servicio.tipo)] || "IconoOtros.png",
    fecha: fecha.fechaTexto || "Fecha por confirmar",
    hora: fecha.horaTexto || "",
    precio: negociacion.precio,
    pago: negociacion.metodoPago,
    propuestas: [],
    nueva: true,
  };
}

let estado = leerEstado();

function solicitudesVisibles() {
  const publicada = solicitudPublicada();
  const todas = publicada ? [publicada, ...SOLICITUDES] : SOLICITUDES;
  const aceptadas = estado.aceptadas.map((a) => a.solicitudId);
  return todas
    .filter((s) => !aceptadas.includes(s.id))
    .map((s) => ({ ...s, propuestas: s.propuestas.filter((p) => !estado.rechazadas.includes(p.id)) }));
}

function historialVisible() {
  return [...estado.aceptadas.map((a) => a.registro), ...HISTORIAL];
}

function fechaHora(s) {
  const texto = s.hora ? `${s.fecha} - ${s.hora}` : s.fecha;
  return texto.replace(/ (a|p)\. m\./g, "\u00a0$1.\u00a0m.");
}

function lineaFecha(s) {
  const p = crearElemento("p", "solicitud-fecha");
  p.append(icono("IconoCalendario.png", "icono-fecha"), fechaHora(s));
  return p;
}

function cabeceraSolicitud(s, etiqueta) {
  const cab = crearElemento("div", "solicitud-cabecera");
  const caja = crearElemento("span", "tipo-icono");
  caja.appendChild(icono(s.icono, "icono-tipo"));

  const info = crearElemento("div", "solicitud-info");
  info.append(crearElemento("h2", "solicitud-titulo", s.titulo), crearElemento("p", "solicitud-lugar", s.lugar), lineaFecha(s));

  const lado = crearElemento("div", "solicitud-lado");
  lado.append(etiqueta, crearElemento("span", "solicitud-precio", s.precio ? soles(s.precio) : "S/ ----.--"));

  cab.append(caja, info, lado);
  return cab;
}

function etiquetaPropuestas(cantidad, nueva) {
  if (cantidad === 0) {
    return crearElemento("span", "etiqueta estado-busqueda", nueva ? "Recién publicada" : "En búsqueda");
  }
  const tag = crearElemento("span", "etiqueta etiqueta-propuestas");
  tag.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 19c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6z"/><circle cx="17" cy="9" r="2.8"/><path d="M16.2 13.2c3.1-.4 5.8 1.7 5.8 5.8h-4.6c0-2.3-.4-4.2-1.2-5.8z"/></svg>';
  tag.append(cantidad === 1 ? "1 propuesta" : `${cantidad} propuestas`);
  return tag;
}

function filaPropuesta(s, p) {
  const li = crearElemento("li", "propuesta");
  li.dataset.id = p.id;

  const persona = crearElemento("div", "propuesta-persona");
  const avatar = crearElemento("span", "propuesta-avatar", p.nombre.charAt(0));
  avatar.setAttribute("aria-hidden", "true");
  const datos = crearElemento("div", "propuesta-datos");
  const calif = crearElemento("p", "propuesta-calificacion");
  calif.append(crearElemento("span", "estrella", "★"), ` ${p.calificacion} (${p.servicios} servicios)`);
  calif.firstChild.setAttribute("aria-hidden", "true");
  datos.append(crearElemento("h3", "propuesta-nombre", p.nombre), calif);
  persona.append(avatar, datos);

  const centro = crearElemento("div", "propuesta-centro");
  const detallesBtn = crearElemento("button", "ver-detalles");
  detallesBtn.type = "button";
  detallesBtn.setAttribute("aria-expanded", "false");
  detallesBtn.append("Ver más detalles ", crearElemento("span", "flecha", "→"));
  const tipo = crearElemento("p", "propuesta-tipo", p.precio === s.precio ? "Acepta tu precio" : "Contraoferta");
  centro.append(detallesBtn, crearElemento("span", "propuesta-precio", soles(p.precio)), tipo);

  const acciones = crearElemento("div", "propuesta-acciones");
  const rechazar = crearElemento("button", "btn-propuesta btn-rechazar", "Rechazar");
  const aceptar = crearElemento("button", "btn-propuesta btn-aceptar", "Aceptar");
  rechazar.type = "button";
  aceptar.type = "button";
  rechazar.setAttribute("aria-label", `Rechazar la propuesta de ${p.nombre}`);
  aceptar.setAttribute("aria-label", `Aceptar la propuesta de ${p.nombre} por ${soles(p.precio)}`);
  acciones.append(rechazar, aceptar);

  const extra = crearElemento("div", "propuesta-extra");
  extra.id = `extra-${p.id}`;
  extra.hidden = true;
  detallesBtn.setAttribute("aria-controls", extra.id);
  const lista = crearElemento("ul", "extra-lista");
  [p.experiencia, p.distancia, "Identidad y antecedentes verificados"].forEach((t) => lista.appendChild(crearElemento("li", "", t)));
  extra.appendChild(lista);
  if (p.motivo) extra.appendChild(crearElemento("p", "extra-motivo", `Motivo de la contraoferta: ${p.motivo}.`));
  if (p.mensaje) extra.appendChild(crearElemento("p", "extra-mensaje", `«${p.mensaje}»`));

  detallesBtn.addEventListener("click", () => {
    extra.hidden = !extra.hidden;
    detallesBtn.setAttribute("aria-expanded", String(!extra.hidden));
    detallesBtn.firstChild.textContent = extra.hidden ? "Ver más detalles " : "Ocultar detalles ";
  });

  rechazar.addEventListener("click", () => rechazarPropuesta(s, p));
  aceptar.addEventListener("click", () => aceptarPropuesta(s, p));

  li.append(persona, centro, acciones, extra);
  return li;
}

function tarjetaSolicitud(s) {
  const li = crearElemento("li", "solicitud-grupo");
  li.dataset.id = s.id;

  const card = crearElemento("article", "solicitud-card" + (s.propuestas.length ? "" : " sin-propuestas"));
  card.appendChild(cabeceraSolicitud(s, etiquetaPropuestas(s.propuestas.length, s.nueva)));

  if (!s.propuestas.length) {
    const vacio = crearElemento("div", "sin-propuestas-bloque");
    vacio.append(
      crearElemento("h3", "propuestas-titulo", "Propuestas recibidas"),
      crearElemento("p", "sin-propuestas-texto", "Aún no hay propuestas para este servicio")
    );
    card.appendChild(vacio);
    li.appendChild(card);
    return li;
  }

  li.appendChild(card);
  li.appendChild(crearElemento("h3", "propuestas-titulo propuestas-titulo-fuera", "Propuestas recibidas"));
  const lista = crearElemento("ul", "lista-propuestas");
  s.propuestas.forEach((p) => lista.appendChild(filaPropuesta(s, p)));
  li.appendChild(lista);
  return li;
}

function tarjetaHistorial(h) {
  const li = crearElemento("li", "");
  const card = crearElemento("details", "historial-card");
  const resumen = document.createElement("summary");

  const info = ESTADOS[h.estado];
  const etiqueta = crearElemento("span", `etiqueta ${info.clase}`, info.texto);
  const cab = cabeceraSolicitud({ ...h, precio: 0 }, etiqueta);
  cab.querySelector(".solicitud-precio").remove();

  const pie = crearElemento("div", "historial-pie");
  const pago = crearElemento("span", "historial-pago");
  pago.append(icono(ICONOS_PAGO[h.pago] || "IconoTarjeta.png", "icono-pago"), h.pago === "Tarjeta" ? "Tarj. Débito" : h.pago);
  const precio = crearElemento("span", "historial-precio", h.estado === "proceso" && !h.precio ? "S/ ----.--" : soles(h.precio));
  pie.append(pago, precio, crearElemento("span", "chevron"));
  pie.lastChild.setAttribute("aria-hidden", "true");

  resumen.append(cab, pie);

  const detalle = crearElemento("div", "historial-detalle");
  const datos = crearElemento("ul", "historial-datos");
  const filas = [["Profesional", h.profesional], ["Dirección", h.direccion]];
  if (h.estado === "proceso" && h.codigo) filas.push(["Código de seguridad", h.codigo]);
  if (h.estado === "cancelado") filas.push(["Detalle", "Cancelaste esta solicitud antes de la visita."]);
  if (h.estado === "finalizado") filas.push(["Detalle", "Pagado al terminar el servicio."]);
  filas.forEach(([clave, valor]) => {
    const fila = document.createElement("li");
    fila.append(crearElemento("span", "dato-clave", clave), crearElemento("span", "dato-valor", valor));
    datos.appendChild(fila);
  });
  detalle.appendChild(datos);

  card.append(resumen, detalle);
  li.appendChild(card);
  return li;
}

const listaPropuestas = document.getElementById("listaPropuestas");
const listaHistorial = document.getElementById("listaHistorial");

function dibujar() {
  const solicitudes = solicitudesVisibles();
  listaPropuestas.innerHTML = "";
  solicitudes.forEach((s) => listaPropuestas.appendChild(tarjetaSolicitud(s)));

  listaHistorial.innerHTML = "";
  historialVisible().forEach((h) => listaHistorial.appendChild(tarjetaHistorial(h)));

  const pendientes = solicitudes.reduce((total, s) => total + s.propuestas.length, 0);
  const contador = document.getElementById("contadorPropuestas");
  contador.textContent = pendientes;
  contador.hidden = pendientes === 0;
  contador.setAttribute("aria-label", `${pendientes} propuestas por revisar`);
  document.getElementById("puntoAviso").hidden = pendientes === 0;

  prepararIconos(listaPropuestas);
  prepararIconos(listaHistorial);
}

function rechazarPropuesta(s, p) {
  estado.rechazadas.push(p.id);
  guardarEstado();
  dibujar();
  const siguiente = listaPropuestas.querySelector(`.solicitud-grupo[data-id="${s.id}"] .btn-propuesta`);
  if (siguiente) siguiente.focus();
  avisar(`Rechazaste la propuesta de ${p.nombre}.`, () => {
    estado.rechazadas = estado.rechazadas.filter((id) => id !== p.id);
    guardarEstado();
    dibujar();
  });
}

const confirmacion = document.getElementById("confirmacion");

function codigoSeguridad() {
  const parte = () => String(Math.floor(1000 + Math.random() * 9000));
  return `${parte()} - ${parte()}`;
}

function aceptarPropuesta(s, p) {
  const codigo = codigoSeguridad();
  estado.aceptadas.unshift({
    solicitudId: s.id,
    registro: {
      id: `h-${s.id}`,
      titulo: s.titulo,
      lugar: s.lugar,
      icono: s.icono,
      fecha: s.fecha,
      hora: s.hora,
      estado: "proceso",
      pago: s.pago,
      precio: p.precio,
      profesional: p.nombre,
      direccion: "Av. Primavera 123, Santiago de Surco",
      codigo,
    },
  });
  guardarEstado();
  dibujar();

  document.getElementById("textoConfirmacion").textContent = `${p.nombre} atenderá tu ${s.titulo.toLowerCase()}. Ya puedes ver el servicio en tu historial.`;
  document.getElementById("precioConfirmacion").textContent = soles(p.precio);
  document.getElementById("fechaConfirmacion").textContent = fechaHora(s);
  document.getElementById("codigoConfirmacion").textContent = `Código de seguridad: ${codigo}`;

  if (typeof confirmacion.showModal === "function") {
    confirmacion.showModal();
  } else {
    confirmacion.setAttribute("open", "");
  }
  document.getElementById("btnVerHistorial").focus();
}

function cerrarConfirmacion() {
  if (typeof confirmacion.close === "function") confirmacion.close();
  else confirmacion.removeAttribute("open");
}

document.getElementById("btnVerHistorial").addEventListener("click", () => {
  cerrarConfirmacion();
  elegirTab(tabHistorial);
});

document.getElementById("btnSeguir").addEventListener("click", () => {
  cerrarConfirmacion();
  tabPropuestas.focus();
});

const tabPropuestas = document.getElementById("tabPropuestas");
const tabHistorial = document.getElementById("tabHistorial");
const tabs = [tabPropuestas, tabHistorial];

function elegirTab(tab, enfocar = true) {
  tabs.forEach((t) => {
    const activa = t === tab;
    t.classList.toggle("activo", activa);
    t.setAttribute("aria-selected", String(activa));
    t.tabIndex = activa ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !activa;
  });
  if (enfocar) tab.focus();
  try {
    history.replaceState(null, "", tab === tabHistorial ? "#historial" : "#propuestas");
  } catch (e) {}
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => elegirTab(tab));
  tab.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      elegirTab(tabs[(i + 1) % tabs.length]);
    }
  });
});

dibujar();
if (window.location.hash === "#historial") elegirTab(tabHistorial, false);
