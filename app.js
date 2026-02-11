// =========================
// ClimaSur • app.js
// - menú mobile
// - WhatsApp CTAs
// - formulario -> WhatsApp
// - chat interno FAQ
// =========================

const CONFIG = {
  waNumber: "5491166310678"
};

function waLink(text) {
  return `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(text)}`;
}

/* ===== Mobile menu ===== */
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

function toggleMenu(open) {
  const isOpen = typeof open === "boolean" ? open : !mobileMenu.classList.contains("is-open");
  mobileMenu.classList.toggle("is-open", isOpen);
  burger?.setAttribute("aria-expanded", String(isOpen));
}

burger?.addEventListener("click", () => toggleMenu());
mobileMenu?.addEventListener("click", (e) => {
  if (e.target.tagName.toLowerCase() === "a") toggleMenu(false);
});

/* ===== WhatsApp CTAs ===== */
const ctaWhatsApp = document.getElementById("ctaWhatsApp");
const cardWhatsApp = document.getElementById("cardWhatsApp");
const contactWhatsApp = document.getElementById("contactWhatsApp");
const waFloat = document.getElementById("waFloat");
const topbarWhatsApp = document.getElementById("topbarWhatsApp");

const baseText =
  "Hola! Quiero pedir presupuesto con ClimaSur.\n" +
  "Servicio: \n" +
  "Zona: \n" +
  "Detalle: ";

[ctaWhatsApp, cardWhatsApp, contactWhatsApp, waFloat, topbarWhatsApp].forEach((el) => {
  el?.addEventListener("click", (e) => {
    e.preventDefault();
    window.open(waLink(baseText), "_blank", "noopener,noreferrer");
  });
});

/* ===== Service buttons ===== */
document.querySelectorAll("[data-service]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const service = btn.getAttribute("data-service");
    const txt =
      `Hola! Quiero presupuesto con ClimaSur.\n` +
      `Servicio: ${service}\n` +
      `Zona: \n` +
      `Detalle: `;
    window.open(waLink(txt), "_blank", "noopener,noreferrer");
  });
});

/* ===== Form -> WhatsApp ===== */
const form = document.getElementById("form");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);

  const name = (data.get("name") || "").toString().trim();
  const zone = (data.get("zone") || "").toString().trim();
  const service = (data.get("service") || "").toString().trim();
  const equipment = (data.get("equipment") || "").toString().trim();
  const detail = (data.get("detail") || "").toString().trim();

  const msg =
    `Hola! Soy ${name}.\n` +
    `Zona: ${zone}\n` +
    `Servicio: ${service}\n` +
    (equipment ? `Equipo: ${equipment}\n` : "") +
    `Detalle: ${detail}\n\n` +
    `¿Me pasan presupuesto y disponibilidad?`;

  window.open(waLink(msg), "_blank", "noopener,noreferrer");
  form.reset();
});

/* ===== Chat interno FAQ ===== */
const CHAT = {
  chips: ["Precio instalación", "Reparación", "Mantenimiento", "Zonas", "Horarios"],
  rules: [
    {
      q: ["precio", "cuanto sale", "instalacion", "instalación", "presupuesto"],
      a:
        "El precio depende del equipo y del lugar.\n" +
        "Para cotizar rápido decime:\n" +
        "• Zona\n• Tipo de equipo (split/inverter)\n• Si hay cañería existente\n" +
        "Podés pasar a WhatsApp y te lo armamos 💬"
    },
    {
      q: ["reparacion", "reparación", "no enfria", "no enfría", "no prende", "gotea", "pierde agua", "ruido"],
      a:
        "En reparaciones hacemos diagnóstico y te explicamos la solución antes de avanzar.\n" +
        "Decime qué falla y tu zona."
    },
    {
      q: ["mantenimiento", "limpieza", "filtros"],
      a:
        "El mantenimiento mejora rendimiento, baja consumo y evita fallas.\n" +
        "Incluye limpieza + chequeo general. Decime zona y tipo de equipo."
    },
    {
      q: ["zona", "zonas", "burzaco", "adrogué", "adrogue", "lomas", "banfield", "temperley", "claypole", "longchamps"],
      a: "Trabajamos en Zona Sur (Burzaco y alrededores). Decime tu barrio y te confirmo disponibilidad."
    },
    {
      q: ["horario", "horarios", "sabado", "sábado"],
      a: "Atendemos de Lun a Sáb. Decime qué día te queda mejor y tu zona."
    }
  ]
};

const chatFab = document.getElementById("chatFab");
const chatWidget = document.getElementById("chatWidget");
const chatClose = document.getElementById("chatClose");
const chatBody = document.getElementById("chatBody");
const chatChips = document.getElementById("chatChips");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatToWA = document.getElementById("chatToWA");

function addMsg(text, who = "bot") {
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function norm(s) {
  return (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function answerFor(userText) {
  const t = norm(userText);
  for (const r of CHAT.rules) {
    if (r.q.some((k) => t.includes(norm(k)))) return r.a;
  }
  return "Decime si necesitás: instalación, reparación, mantenimiento, zonas u horarios 👇";
}

function renderChips() {
  chatChips.innerHTML = "";
  CHAT.chips.forEach((label) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chipbtn";
    b.textContent = label;
    b.addEventListener("click", () => {
      addMsg(label, "me");
      addMsg(answerFor(label), "bot");
    });
    chatChips.appendChild(b);
  });
}

function openChat() {
  chatWidget.classList.add("is-open");
  chatWidget.setAttribute("aria-hidden", "false");
  if (chatBody.childElementCount === 0) {
    addMsg("¡Hola! Soy el asistente de ClimaSur 👋\n¿Qué necesitás?", "bot");
    renderChips();
  }
  setTimeout(() => chatInput?.focus(), 50);
}

function closeChat() {
  chatWidget.classList.remove("is-open");
  chatWidget.setAttribute("aria-hidden", "true");
}

chatFab?.addEventListener("click", openChat);
chatClose?.addEventListener("click", closeChat);

chatForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = (chatInput.value || "").trim();
  if (!text) return;
  addMsg(text, "me");
  addMsg(answerFor(text), "bot");
  chatInput.value = "";
});

chatToWA?.addEventListener("click", () => {
  window.open(waLink(baseText), "_blank", "noopener,noreferrer");
});
// ===== Splash / Entrada =====
const splash = document.getElementById("splash");
const enterBtn = document.getElementById("enterBtn");

function closeSplash(){
  if(!splash) return;
  splash.classList.add("is-leaving");
  splash.setAttribute("aria-hidden", "true");
  setTimeout(() => splash.remove(), 520); // lo sacamos del DOM
}

enterBtn?.addEventListener("click", closeSplash);

// Opcional: cerrar con Enter
document.addEventListener("keydown", (e)=>{
  if(e.key === "Enter" && document.getElementById("splash")) closeSplash();
});
