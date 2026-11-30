const ICONOS = {
  "escoba": "<path d=\"M12.5 11.5L20 4\"/><path d=\"M9.5 10.5l4 4\"/><path d=\"M10 11l-6 6c-.6.6-.6 1.4 0 2l1 1c.6.6 1.4.6 2 0l6-6\"/><path d=\"M6.5 15.5l2 2\"/><path d=\"M8.5 13.5l2 2\"/>",
  "edificio": "<rect x=\"4\" y=\"3\" width=\"11\" height=\"18\" rx=\"1\"/><path d=\"M15 9h4a1 1 0 0 1 1 1v11h-5\"/><path d=\"M7.5 7h1.5M11 7h1M7.5 11h1.5M11 11h1M7.5 15h1.5M11 15h1\"/><path d=\"M8.5 21v-3h3v3\"/>",
  "spray": "<path d=\"M8.5 9h5l1.5 3v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-8z\"/><path d=\"M9.5 9V5.5h3V9\"/><path d=\"M12.5 5.5H16l1 1.5\"/><path d=\"M19.5 4h.01M21 6.5h.01M19.5 9h.01\"/>",
  "olla": "<path d=\"M4 10h16v6.5A3.5 3.5 0 0 1 16.5 20h-9A3.5 3.5 0 0 1 4 16.5z\"/><path d=\"M2 10h2M20 10h2\"/><path d=\"M9 7c0-1 1-1.5 1-3M13 7c0-1 1-1.5 1-3\"/>",
  "sofa": "<path d=\"M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3\"/><path d=\"M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"/><path d=\"M6 18v2M18 18v2\"/>",
  "gota": "<path d=\"M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z\"/><path d=\"M9.5 14.5A2.5 2.5 0 0 0 12 17\"/>",
  "ventana": "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"1.5\"/><path d=\"M12 3v18M4 12h16\"/><path d=\"M7 8l2-2M15 16l2-2\"/>",
  "escalera": "<path d=\"M3 20h5v-4.5h4.5V11H17V6.5h4\"/><path d=\"M3 20h18\"/>",
  "caja": "<path d=\"M3 8l9-5 9 5v8l-9 5-9-5z\"/><path d=\"M3 8l9 5 9-5M12 13v8\"/>",
  "planta": "<path d=\"M12 21v-8\"/><path d=\"M12 13c0-4 3-7 7-7 0 4-3 7-7 7z\"/><path d=\"M12 15.5c0-3-2.5-5.5-6-5.5 0 3.5 2.5 5.5 6 5.5z\"/><path d=\"M8 21h8\"/>",
  "alfombra": "<rect x=\"5\" y=\"4\" width=\"14\" height=\"16\" rx=\"1\"/><path d=\"M7 2v2M10 2v2M14 2v2M17 2v2M7 20v2M10 20v2M14 20v2M17 20v2\"/><path d=\"M9.5 9.5h5v5h-5z\"/>",
  "campana": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/>",
  "chevron": "<path d=\"M6 9l6 6 6-6\"/>",
  "flecha-izq": "<path d=\"M19 12H5M12 19l-7-7 7-7\"/>",
  "flecha-der": "<path d=\"M5 12h14M12 5l7 7-7 7\"/>",
  "pin": "<path d=\"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>",
  "calendario": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/>",
  "reloj": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
  "check": "<path d=\"M5 12.5l4.5 4.5L19 7.5\"/>",
  "camara": "<path d=\"M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>",
  "usuario": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>",
  "escudo": "<path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/><path d=\"M9 12l2 2 4-4\"/>",
  "documento": "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6M8 13h8M8 17h5\"/>",
  "llave": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z\"/>",
  "billetera": "<path d=\"M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v3\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3\"/><path d=\"M21 12h-4a2 2 0 0 0 0 4h4z\"/>",
  "info": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5M12 8h.01\"/>",
  "mensaje": "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>",
  "salir": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9\"/>",
  "bandera": "<path d=\"M5 22V4h12l-2 4 2 4H5\"/>",
  "intercambio": "<path d=\"M17 3l4 4-4 4M3 7h18M7 21l-4-4 4-4M21 17H3\"/>",
  "casa": "<path d=\"M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z\"/>",
  "x": "<path d=\"M18 6L6 18M6 6l12 12\"/>",
  "pago": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M2 10h20M6 15h4\"/>",
  "regla": "<path d=\"M3 17l14-14 4 4L7 21z\"/><path d=\"M7 13l2 2M10 10l2 2M13 7l2 2\"/>",
  "estrella": "<path fill=\"currentColor\" stroke=\"none\" d=\"M12 2.5l2.9 5.9 6.6 1-4.8 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.5 9.4l6.6-1z\"/>"
};

function svg(nombre, clase) {
  return `<svg class="ico${clase ? " " + clase : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[nombre] || ""}</svg>`;
}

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
let temporizadorToast;

function avisar(texto) {
  toast.textContent = texto;
  toast.hidden = false;
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => (toast.hidden = true), 2600);
}

function leerDato(clave, porDefecto) {
  try {
    const valor = JSON.parse(sessionStorage.getItem(clave));
    return valor === null ? porDefecto : valor;
  } catch (e) {
    return porDefecto;
  }
}

function guardarDato(clave, valor) {
  try {
    sessionStorage.setItem(clave, JSON.stringify(valor));
  } catch (e) {}
}

const $ = (id) => document.getElementById(id);

function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function conIcono(etiqueta, clase, icono, texto) {
  const el = crear(etiqueta, clase);
  el.innerHTML = svg(icono);
  el.append(texto);
  return el;
}

function tile(icono, color) {
  const caja = crear("span", `tile tile-${color}`);
  caja.innerHTML = svg(icono);
  return caja;
}

function metaLinea(icono, texto) {
  return conIcono("p", "meta-linea", icono, texto);
}

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const DIAS_CORTOS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
  "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

function aFecha(texto) {
  const [a, m, d] = texto.split("-").map(Number);
  return new Date(a, m - 1, d);
}

function minutos(hora) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

function horaValor(total) {
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function horaTexto(valor) {
  const total = typeof valor === "string" ? minutos(valor) : valor;
  const h = Math.floor(total / 60);
  const m = total % 60;
  const sufijo = h < 12 ? "a.\u00a0m." : "p.\u00a0m.";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")}\u00a0${sufijo}`;
}

function rangoTexto(inicio, fin) {
  return `${horaTexto(inicio)} – ${horaTexto(fin)}`;
}

function duracionTexto(total) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h && m) return `${h}\u00a0h ${m}\u00a0min`;
  return h ? `${h}\u00a0h` : `${m}\u00a0min`;
}

function diferenciaDias(dia) {
  return Math.round((aFecha(dia) - aFecha(HOY)) / 86400000);
}

function diaRelativo(dia) {
  const d = diferenciaDias(dia);
  if (d === 0) return "Hoy";
  if (d === 1) return "Mañana";
  return DIAS_CORTOS[aFecha(dia).getDay()];
}

function diaLargo(dia) {
  const f = aFecha(dia);
  const base = `${DIAS[f.getDay()]} ${f.getDate()} de ${MESES[f.getMonth()]}`;
  const d = diferenciaDias(dia);
  if (d === 0) return `Hoy, ${base}`;
  if (d === 1) return `Mañana, ${base}`;
  return base.charAt(0).toUpperCase() + base.slice(1);
}

function cuandoTexto(s) {
  return `${diaRelativo(s.dia)}, ${horaTexto(s.inicio)}`;
}

function esperar(titulo, texto, destino) {
  const capa = crear("div", "espera");
  capa.setAttribute("role", "status");
  capa.setAttribute("aria-live", "polite");
  const caja = crear("div", "espera-caja");
  caja.append(crear("span", "spinner"), crear("p", "espera-titulo", titulo), crear("p", "espera-texto", texto));
  capa.appendChild(caja);
  document.body.appendChild(capa);
  setTimeout(() => {
    window.location.href = destino;
  }, 2400);
}

const HOY = "2026-11-16";
const SEMANA = ["2026-11-16", "2026-11-17", "2026-11-18", "2026-11-19", "2026-11-20", "2026-11-21"];
const JORNADA = { inicio: "09:00", fin: "18:00" };
const ESPACIO_MINIMO = 75;

const CLAVE_AGENDA = "casalista-pro-agenda";
const CLAVE_RESPUESTAS = "casalista-pro-respuestas";
const CLAVE_FLUJO = "casalista-pro-flujo";

const SOLICITUDES = [
  {
    id: "departamento",
    titulo: "Limpieza de departamento",
    icono: "escoba",
    color: "amarillo",
    distrito: "San Isidro",
    km: 2.1,
    dia: "2026-11-16",
    inicio: "15:00",
    fin: "16:00",
    precio: 80,
    sugerido: [70, 95],
    pago: "Yape",
    publicada: "Publicada hace 10 min",
    inmueble: "Departamento de 1 dormitorio",
    tamano: "55 m²",
    extras: "Sin mascotas · Usa los productos del cliente",
    descripcion: "Necesito una limpieza general del departamento: barrer y trapear, limpiar la cocina y el baño, y sacudir los muebles. Es un departamento pequeño y lo dejo ordenado para que solo sea limpieza.",
    fotos: ["Sala y comedor", "Cocina", "Baño"],
    cliente: { nombre: "Ana Torres", calificacion: 4.9, pedidos: 8 },
    direccion: "Av. Javier Prado Oeste 1150, dpto. 402, San Isidro",
    referencia: "Edificio con portería, frente al parque El Olivar.",
  },
  {
    id: "oficina",
    titulo: "Limpieza de oficina",
    icono: "edificio",
    color: "teal",
    distrito: "Miraflores",
    km: 3.2,
    dia: "2026-11-17",
    inicio: "09:00",
    fin: "11:00",
    precio: 120,
    sugerido: [110, 150],
    pago: "Transferencia",
    publicada: "Publicada hace 25 min",
    inmueble: "Oficina de 6 escritorios",
    tamano: "80 m²",
    extras: "Incluye vidrios interiores",
    descripcion: "Limpieza de la oficina antes de que empiece la jornada: escritorios, pisos, kitchenette y dos baños. También hay que sacar la basura y limpiar los vidrios por dentro.",
    fotos: ["Área de escritorios", "Kitchenette"],
    cliente: { nombre: "Estudio Rivas", calificacion: 4.8, pedidos: 12 },
    direccion: "Av. Larco 1301, of. 604, Miraflores",
    referencia: "Torre Larco, recepción en el primer piso.",
  },
  {
    id: "profunda",
    titulo: "Limpieza profunda",
    icono: "spray",
    color: "naranja",
    distrito: "Surco",
    km: 4.1,
    dia: "2026-11-20",
    inicio: "10:00",
    fin: "13:00",
    precio: 100,
    sugerido: [120, 160],
    pago: "Efectivo",
    publicada: "Publicada hace 1 h",
    inmueble: "Casa de 3 dormitorios",
    tamano: "120 m²",
    extras: "Hay un perro · Llevar productos",
    descripcion: "Limpieza profunda después de una remodelación: polvo en muebles y ventanas, pisos con restos de pintura y limpieza completa de la cocina y de dos baños.",
    fotos: ["Sala con polvo", "Ventanas", "Cocina"],
    cliente: { nombre: "Rosa Díaz", calificacion: 4.7, pedidos: 5 },
    direccion: "Calle Monte Rosa 255, Santiago de Surco",
    referencia: "Casa blanca con portón negro.",
  },
  {
    id: "cocina",
    titulo: "Limpieza de cocina",
    icono: "olla",
    color: "azul",
    distrito: "San Isidro",
    km: 0.6,
    dia: "2026-11-16",
    inicio: "13:45",
    fin: "14:45",
    precio: 50,
    sugerido: [45, 65],
    pago: "Yape",
    publicada: "Publicada hace 5 min",
    inmueble: "Cocina de departamento",
    tamano: "12 m²",
    extras: "Desengrasar campana y horno",
    descripcion: "Necesito desengrasar la cocina: campana, horno, mayólicas y reposteros por fuera. Tengo los productos.",
    fotos: ["Campana", "Horno"],
    cliente: { nombre: "Marta Gómez", calificacion: 5.0, pedidos: 3 },
    direccion: "Calle Los Laureles 210, dpto. 301, San Isidro",
    referencia: "A media cuadra de la avenida Camino Real.",
  },
  {
    id: "muebles",
    titulo: "Lavado de muebles",
    icono: "sofa",
    color: "teal",
    distrito: "San Isidro",
    km: 1.1,
    dia: "2026-11-16",
    inicio: "13:30",
    fin: "14:45",
    precio: 70,
    sugerido: [60, 90],
    pago: "Tarjeta",
    publicada: "Publicada hace 30 min",
    inmueble: "Sofá de 3 cuerpos y 2 sillas",
    tamano: "Tela clara",
    extras: "Manchas de café en el sofá",
    descripcion: "Lavado de un sofá de tres cuerpos y dos sillas de comedor tapizadas. El sofá tiene manchas de café en los cojines.",
    fotos: ["Sofá", "Sillas"],
    cliente: { nombre: "Jorge Paredes", calificacion: 4.6, pedidos: 4 },
    direccion: "Av. Petit Thouars 3320, San Isidro",
    referencia: "Casa de dos pisos, timbre 1.",
  },
  {
    id: "banos",
    titulo: "Limpieza de baños",
    icono: "gota",
    color: "azul",
    distrito: "Lince",
    km: 1.8,
    dia: "2026-11-16",
    inicio: "14:00",
    fin: "15:00",
    precio: 45,
    sugerido: [40, 60],
    pago: "Efectivo",
    publicada: "Publicada hace 40 min",
    inmueble: "2 baños",
    tamano: "—",
    extras: "Sarro en la ducha",
    descripcion: "Limpieza a fondo de dos baños: sarro en la ducha, inodoros, lavatorios y espejos.",
    fotos: ["Ducha"],
    cliente: { nombre: "Lucía Ramos", calificacion: 4.9, pedidos: 9 },
    direccion: "Jr. Manuel Candamo 480, dpto. 202, Lince",
    referencia: "Edificio verde junto a la farmacia.",
  },
  {
    id: "ventanas",
    titulo: "Limpieza de ventanas",
    icono: "ventana",
    color: "teal",
    distrito: "Miraflores",
    km: 2.9,
    dia: "2026-11-16",
    inicio: "14:30",
    fin: "15:45",
    precio: 60,
    sugerido: [55, 75],
    pago: "Yape",
    publicada: "Publicada hace 1 h",
    inmueble: "Departamento en piso 5",
    tamano: "6 ventanas",
    extras: "Solo por dentro",
    descripcion: "Limpieza de seis ventanas por dentro, con sus rieles y marcos.",
    fotos: ["Ventanas de la sala"],
    cliente: { nombre: "Patricia Lozano", calificacion: 4.8, pedidos: 6 },
    direccion: "Calle Schell 520, dpto. 501, Miraflores",
    referencia: "Edificio gris, portería 24 h.",
  },
  {
    id: "escaleras",
    titulo: "Limpieza de escaleras",
    icono: "escalera",
    color: "amarillo",
    distrito: "San Borja",
    km: 1.6,
    dia: "2026-11-17",
    inicio: "13:45",
    fin: "14:45",
    precio: 55,
    sugerido: [50, 70],
    pago: "Yape",
    publicada: "Publicada hace 2 h",
    inmueble: "Escalera de edificio",
    tamano: "4 pisos",
    extras: "Incluye pasamanos",
    descripcion: "Barrer, trapear y limpiar el pasamanos de la escalera de un edificio de cuatro pisos.",
    fotos: ["Escalera"],
    cliente: { nombre: "Junta del edificio Las Artes", calificacion: 4.7, pedidos: 10 },
    direccion: "Av. San Luis 2240, San Borja",
    referencia: "Edificio Las Artes, conserje en la entrada.",
  },
  {
    id: "mudanza",
    titulo: "Limpieza post mudanza",
    icono: "caja",
    color: "naranja",
    distrito: "Miraflores",
    km: 2.2,
    dia: "2026-11-18",
    inicio: "14:00",
    fin: "17:00",
    precio: 150,
    sugerido: [140, 180],
    pago: "Transferencia",
    publicada: "Publicada hace 3 h",
    inmueble: "Departamento vacío",
    tamano: "90 m²",
    extras: "Sin muebles",
    descripcion: "Limpieza completa de un departamento vacío después de la mudanza: pisos, closets, cocina y dos baños.",
    fotos: ["Sala vacía", "Closets"],
    cliente: { nombre: "Diego Salas", calificacion: 4.5, pedidos: 2 },
    direccion: "Av. José Pardo 610, dpto. 702, Miraflores",
    referencia: "Edificio blanco frente al parque.",
  },
  {
    id: "general",
    titulo: "Limpieza general",
    icono: "escoba",
    color: "amarillo",
    distrito: "Surco",
    km: 1.4,
    dia: "2026-11-19",
    inicio: "10:00",
    fin: "12:00",
    precio: 70,
    sugerido: [65, 85],
    pago: "Yape",
    publicada: "Publicada hace 4 h",
    inmueble: "Casa de 2 dormitorios",
    tamano: "70 m²",
    extras: "Hay un gato",
    descripcion: "Limpieza general de la casa: dormitorios, sala, cocina y un baño.",
    fotos: ["Sala"],
    cliente: { nombre: "Carmen Vela", calificacion: 4.9, pedidos: 7 },
    direccion: "Calle Las Gardenias 172, Santiago de Surco",
    referencia: "Casa de dos pisos con portón negro.",
  },
  {
    id: "terraza",
    titulo: "Limpieza de terraza",
    icono: "planta",
    color: "teal",
    distrito: "Jesús María",
    km: 1.2,
    dia: "2026-11-20",
    inicio: "16:30",
    fin: "17:45",
    precio: 60,
    sugerido: [55, 75],
    pago: "Efectivo",
    publicada: "Publicada hace 2 h",
    inmueble: "Terraza de departamento",
    tamano: "25 m²",
    extras: "Con macetas",
    descripcion: "Limpieza de una terraza con piso de cerámica, barandas de vidrio y macetas.",
    fotos: ["Terraza"],
    cliente: { nombre: "Óscar Villena", calificacion: 4.6, pedidos: 3 },
    direccion: "Av. Salaverry 1820, dpto. 1001, Jesús María",
    referencia: "Torre con fachada de vidrio.",
  },
  {
    id: "vidrios",
    titulo: "Limpieza de vidrios",
    icono: "ventana",
    color: "azul",
    distrito: "Surco",
    km: 1.0,
    dia: "2026-11-21",
    inicio: "14:00",
    fin: "15:30",
    precio: 65,
    sugerido: [60, 80],
    pago: "Yape",
    publicada: "Publicada hace 5 h",
    inmueble: "Casa de 2 pisos",
    tamano: "10 mamparas",
    extras: "Por dentro y por fuera en el primer piso",
    descripcion: "Limpieza de mamparas y ventanas del primer piso por dentro y por fuera.",
    fotos: ["Mamparas"],
    cliente: { nombre: "Elena Chávez", calificacion: 4.8, pedidos: 4 },
    direccion: "Av. El Polo 760, Santiago de Surco",
    referencia: "Condominio, casa 14.",
  },
];

const AGENDA_BASE = [
  { id: "a-depto", titulo: "Limpieza de departamento", icono: "escoba", color: "amarillo", distrito: "Miraflores", cliente: "Lucía Ramos", direccion: "Calle Alcanfores 455, dpto. 3B, Miraflores", dia: "2026-11-16", inicio: "09:00", fin: "11:00", precio: 85, codigo: "3917 - 5208" },
  { id: "a-oficina", titulo: "Limpieza de oficina", icono: "edificio", color: "teal", distrito: "San Isidro", cliente: "Estudio Paredes", direccion: "Av. Camino Real 390, of. 801, San Isidro", dia: "2026-11-16", inicio: "12:00", fin: "13:30", precio: 130, codigo: "6152 - 0843" },
  { id: "a-profunda", titulo: "Limpieza profunda", icono: "spray", color: "naranja", distrito: "Surco", cliente: "Carmen Vela", direccion: "Av. Primavera 1050, Santiago de Surco", dia: "2026-11-16", inicio: "16:00", fin: "18:00", precio: 140, codigo: "2740 - 9361" },
  { id: "a-alfombras", titulo: "Limpieza de alfombras", icono: "alfombra", color: "azul", distrito: "San Borja", cliente: "Elena Chávez", direccion: "Av. Aviación 3120, San Borja", dia: "2026-11-17", inicio: "11:30", fin: "13:30", precio: 90, codigo: "5083 - 4417" },
  { id: "a-general", titulo: "Limpieza general", icono: "escoba", color: "amarillo", distrito: "Lince", cliente: "Hugo Salinas", direccion: "Av. Arequipa 2450, Lince", dia: "2026-11-17", inicio: "15:00", fin: "17:00", precio: 75, codigo: "1846 - 2290" },
  { id: "a-oficina2", titulo: "Limpieza de oficina", icono: "edificio", color: "teal", distrito: "Miraflores", cliente: "Agencia Norte", direccion: "Calle Bolognesi 125, of. 302, Miraflores", dia: "2026-11-18", inicio: "09:00", fin: "11:00", precio: 120, codigo: "7731 - 0518" },
  { id: "a-depto2", titulo: "Limpieza de departamento", icono: "escoba", color: "amarillo", distrito: "Jesús María", cliente: "Raúl Benavides", direccion: "Jr. Huiracocha 1290, Jesús María", dia: "2026-11-20", inicio: "14:00", fin: "16:00", precio: 80, codigo: "4402 - 6631" },
  { id: "a-profunda2", titulo: "Limpieza profunda", icono: "spray", color: "naranja", distrito: "Surco", cliente: "Diana Rojas", direccion: "Av. Caminos del Inca 1540, Santiago de Surco", dia: "2026-11-21", inicio: "09:00", fin: "12:00", precio: 150, codigo: "9025 - 3374" },
];

function buscarSolicitud(id) {
  return SOLICITUDES.find((s) => s.id === id);
}

function respuestas() {
  return leerDato(CLAVE_RESPUESTAS, {});
}

function guardarRespuesta(id, respuesta) {
  const todas = respuestas();
  todas[id] = respuesta;
  guardarDato(CLAVE_RESPUESTAS, todas);
}

function serviciosAgregados() {
  return leerDato(CLAVE_AGENDA, []);
}

function agregarAAgenda(servicio) {
  const lista = serviciosAgregados().filter((s) => s.id !== servicio.id);
  lista.push(servicio);
  guardarDato(CLAVE_AGENDA, lista);
}

function serviciosDelDia(dia) {
  return [...AGENDA_BASE, ...serviciosAgregados()]
    .filter((s) => s.dia === dia)
    .sort((a, b) => minutos(a.inicio) - minutos(b.inicio));
}

function estadoServicio(s, indice) {
  if (s.agregado) return { texto: "Confirmado", clase: "chip-confirmado" };
  if (s.dia === HOY && indice === 0) return { texto: "En curso", clase: "chip-curso" };
  if (s.dia === HOY && indice === 1) return { texto: "Por iniciar", clase: "chip-iniciar" };
  return { texto: "Programado", clase: "chip-programado" };
}

function bloquesDelDia(dia) {
  const bloques = [];
  let cursor = minutos(JORNADA.inicio);

  serviciosDelDia(dia).forEach((s, i) => {
    const inicio = minutos(s.inicio);
    if (inicio > cursor) bloques.push({ tipo: "libre", desde: cursor, hasta: inicio });
    bloques.push({ tipo: "servicio", ...s, estado: estadoServicio(s, i) });
    cursor = Math.max(cursor, minutos(s.fin));
  });

  const fin = minutos(JORNADA.fin);
  if (fin > cursor) bloques.push({ tipo: "libre", desde: cursor, hasta: fin });
  return bloques;
}

function espaciosLibres(dia) {
  return bloquesDelDia(dia).filter((b) => b.tipo === "libre" && b.hasta - b.desde >= ESPACIO_MINIMO);
}

function resumenDia(dia) {
  const servicios = serviciosDelDia(dia);
  return {
    cantidad: servicios.length,
    ingresos: servicios.reduce((total, s) => total + s.precio, 0),
    libre: espaciosLibres(dia).reduce((total, e) => total + e.hasta - e.desde, 0),
  };
}

function enlaceCercanas(dia, espacio) {
  return `SolicitudesCercanas.html?dia=${dia}&desde=${horaValor(espacio.desde)}&hasta=${horaValor(espacio.hasta)}`;
}

function codigoSeguridad() {
  const parte = () => String(Math.floor(1000 + Math.random() * 9000));
  return `${parte()} - ${parte()}`;
}

function servicioDesde(s, precio, codigo) {
  return {
    id: s.id,
    titulo: s.titulo,
    icono: s.icono,
    color: s.color,
    distrito: s.distrito,
    cliente: s.cliente.nombre,
    direccion: s.direccion,
    dia: s.dia,
    inicio: s.inicio,
    fin: s.fin,
    precio,
    codigo,
    agregado: true,
  };
}

function primerNombre(s) {
  return s.cliente.nombre.split(" ")[0];
}

const parametros = new URLSearchParams(window.location.search);
const dia = SEMANA.includes(parametros.get("dia")) ? parametros.get("dia") : HOY;
const formato = /^\d{2}:\d{2}$/;
let espacio = null;

if (formato.test(parametros.get("desde") || "") && formato.test(parametros.get("hasta") || "")) {
  espacio = { desde: minutos(parametros.get("desde")), hasta: minutos(parametros.get("hasta")) };
}

if (!espacio || espacio.hasta <= espacio.desde) {
  espacio = espaciosLibres(dia).sort((a, b) => (b.hasta - b.desde) - (a.hasta - a.desde))[0]
    || { desde: minutos(JORNADA.inicio), hasta: minutos(JORNADA.fin) };
}

const desdeValor = horaValor(espacio.desde);
const hastaValor = horaValor(espacio.hasta);
const consulta = `dia=${dia}&desde=${desdeValor}&hasta=${hastaValor}`;
let orden = "distancia";

$("enlaceVolver").href = `Agenda.html?dia=${dia}`;
$("vacioVolver").href = `Agenda.html?dia=${dia}`;
$("espacioHora").textContent = rangoTexto(espacio.desde, espacio.hasta);
$("espacioDia").textContent = `${diaLargo(dia)} · ${duracionTexto(espacio.hasta - espacio.desde)}`;

const delDia = serviciosDelDia(dia);
const anterior = delDia.filter((s) => minutos(s.fin) <= espacio.desde).pop();
const siguiente = delDia.find((s) => minutos(s.inicio) >= espacio.hasta);

function vecino(etiqueta, s) {
  const li = crear("li", "vecino");
  const texto = crear("span", "vecino-texto");
  texto.append(crear("span", "vecino-hora", etiqueta), `${s.titulo} · ${s.distrito}`);
  li.append(tile(s.icono, s.color), texto);
  return li;
}

if (anterior) $("vecinos").appendChild(vecino(`Antes · termina ${horaTexto(anterior.fin)}`, anterior));
if (siguiente) $("vecinos").appendChild(vecino(`Después · empieza ${horaTexto(siguiente.inicio)}`, siguiente));
if (!anterior && !siguiente) $("vecinos").appendChild(crear("li", "vecino-vacio", "No tienes otros servicios este día."));

function seCruza(c) {
  return delDia.some((s) => minutos(c.inicio) < minutos(s.fin) && minutos(c.fin) > minutos(s.inicio));
}

function compatibles() {
  const todas = respuestas();
  return SOLICITUDES
    .filter((c) => c.dia === dia && c.km <= 3)
    .filter((c) => minutos(c.inicio) >= espacio.desde && minutos(c.fin) <= espacio.hasta)
    .filter((c) => !todas[c.id] && !seCruza(c))
    .sort((a, b) => (orden === "precio" ? b.precio - a.precio : a.km - b.km));
}

function aceptar(c) {
  const codigo = codigoSeguridad();
  agregarAAgenda(servicioDesde(c, c.precio, codigo));
  guardarRespuesta(c.id, { estado: "confirmada", monto: c.precio });
  window.location.href = `AgendaActualizada.html?dia=${dia}&nuevo=${c.id}&desde=${desdeValor}&hasta=${hastaValor}`;
}

function contraofertar(c) {
  guardarDato(CLAVE_FLUJO, { id: c.id, espacio: { dia, desde: desdeValor, hasta: hastaValor } });
  window.location.href = "Contraoferta.html";
}

function descartar(tarjeta, c) {
  tarjeta.classList.add("descartada");
  const aviso = crear("div", "descarte");
  const deshacer = crear("button", "btn btn-sm btn-borde", "Deshacer");
  deshacer.type = "button";
  aviso.append(crear("p", "", `Rechazaste «${c.titulo}».`), deshacer);
  tarjeta.appendChild(aviso);
  deshacer.focus();
  avisar("Solicitud rechazada.");

  const temporizador = setTimeout(() => {
    guardarRespuesta(c.id, { estado: "rechazada" });
    dibujarLista();
  }, 6000);

  deshacer.addEventListener("click", () => {
    clearTimeout(temporizador);
    aviso.remove();
    tarjeta.classList.remove("descartada");
    tarjeta.querySelector(".btn-descartar").focus();
  });
}

function tarjeta(c) {
  const li = crear("li", "card sol");
  li.dataset.id = c.id;

  const cuerpo = crear("div", "sol-cuerpo");
  const info = crear("div", "sol-info");
  const titulo = crear("h3", "sol-titulo");
  const enlace = crear("a", "", c.titulo);
  enlace.href = `DetalleSolicitud.html?id=${c.id}&origen=cercanas&${consulta}`;
  titulo.appendChild(enlace);
  info.append(
    titulo,
    metaLinea("pin", `${c.distrito} (${c.km} km)`),
    metaLinea("reloj", `${rangoTexto(c.inicio, c.fin)} · ${duracionTexto(minutos(c.fin) - minutos(c.inicio))}`)
  );

  const lado = crear("div", "sol-lado");
  const btnAceptar = crear("button", "btn btn-amarillo btn-sm", "Aceptar");
  btnAceptar.type = "button";
  btnAceptar.setAttribute("aria-label", `Aceptar ${c.titulo} por S/ ${c.precio}`);
  btnAceptar.addEventListener("click", () => aceptar(c));
  lado.append(crear("span", "precio", `S/ ${c.precio}`), btnAceptar);
  cuerpo.append(tile(c.icono, c.color), info, lado);

  const margen = espacio.hasta - minutos(c.fin);
  const encaja = conIcono("p", "encaja", "check", siguiente && margen
    ? `Encaja en tu horario · te quedan ${duracionTexto(margen)} antes del siguiente servicio`
    : "Encaja en tu horario");

  const pie = crear("div", "sol-pie");
  const verDetalles = crear("a", "sol-enlace", "Ver detalles");
  verDetalles.href = enlace.href;
  const btnContra = crear("button", "sol-enlace", "Contraofertar");
  const btnDescartar = crear("button", "sol-enlace sol-rechazar btn-descartar", "Rechazar");
  btnContra.type = "button";
  btnDescartar.type = "button";
  btnContra.addEventListener("click", () => contraofertar(c));
  btnDescartar.addEventListener("click", () => descartar(li, c));
  pie.append(verDetalles, btnContra, btnDescartar);

  li.append(cuerpo, encaja, pie);
  return li;
}

function dibujarLista() {
  const resultado = compatibles();
  const lista = $("lista");
  lista.innerHTML = "";
  resultado.forEach((c) => lista.appendChild(tarjeta(c)));
  $("tituloLista").textContent = resultado.length === 1 ? "1 solicitud encaja" : `${resultado.length} solicitudes encajan`;
  $("vacio").hidden = resultado.length > 0;
  document.querySelector(".orden").hidden = resultado.length < 2;
}

document.querySelectorAll(".orden-btn").forEach((boton) => {
  boton.addEventListener("click", () => {
    orden = boton.dataset.orden;
    document.querySelectorAll(".orden-btn").forEach((b) => {
      b.classList.toggle("activo", b === boton);
      b.setAttribute("aria-pressed", String(b === boton));
    });
    dibujarLista();
  });
});

dibujarLista();
