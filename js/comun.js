/* Lo que comparten las páginas internas
   (propiedad.html y desarrollo.html): textos seguros, precios,
   WhatsApp, menú del celular y pie. */
window.PE = (() => {
  const S = window.SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Todo lo que sale de data.js se escapa antes de entrar al HTML
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (n) => Number(n) || 0;
  const dec = (n) => num(n).toLocaleString("es-AR", { maximumFractionDigits: 2 });
  const money = (n, cur) => {
    const v = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 }).format(num(n));
    return cur === "USD" ? `USD ${v}` : `$ ${v}`;
  };
  // quien: "estudio" abre el WhatsApp del estudio jurídico; cualquier otro valor, el de la inmobiliaria
  const waLink = (msg, quien) => {
    const est = quien === "estudio";
    const tel = String(est ? S.whatsappEstudio : S.whatsapp).replace(/\D/g, "");
    return `https://wa.me/${tel}?text=${encodeURIComponent(msg || (est ? S.whatsappEstudioMensaje : S.whatsappMensaje))}`;
  };
  const esEnlace = (u) => /^https:\/\//.test(u || "");

  // Botón de tour virtual: siempre visible; sin enlace queda como "Próximamente"
  const tourBtn = (url) => (esEnlace(url)
    ? `<a class="dtour" href="${esc(url)}" target="_blank" rel="noopener"><span class="dtour__ic"><svg><use href="#i-arrow"/></svg></span>Tour virtual</a>`
    : `<span class="dtour is-soon" aria-disabled="true"><span class="dtour__ic"><svg><use href="#i-arrow"/></svg></span>Tour virtual<small>Próximamente</small></span>`);

  // Se llama una vez que el contenido de la página ya está armado
  const iniciar = () => {
    $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.waMsg, a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
    $$("[data-ig]").forEach((a) => { if (esEnlace(S.instagram)) a.href = S.instagram; });
    $$("[data-mail]").forEach((a) => (a.href = `mailto:${S.email}`));
    $$("[data-mail-text]").forEach((el) => (el.textContent = S.email));
    $("#year").textContent = new Date().getFullYear();
    if (S.matricula) { $("#matricula").textContent = S.matricula; $("#matricula").hidden = false; }
    $$("svg:not([aria-hidden])").forEach((s) => s.setAttribute("aria-hidden", "true"));

    // Menú del celular: mientras está abierto, el resto de la página queda inerte
    const burger = $("#burger"), menu = $("#menu"), waFloat = $("#waFloat");
    const outside = [$("#contenido"), $(".footer"), waFloat, $(".skip")];
    const setMenu = (open) => {
      burger.setAttribute("aria-expanded", open);
      $(".burger__label", burger).textContent = open ? "Cerrar" : "Menú";
      document.documentElement.classList.toggle("no-scroll", open);
      waFloat.classList.toggle("is-hidden", open);
      outside.forEach((el) => el && (el.inert = open));
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add("is-open")));
        setTimeout(() => $("a", menu).focus(), 80);
      } else {
        menu.classList.remove("is-open");
        setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 450);
      }
    };
    burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    addEventListener("keydown", (e) => {
      if (burger.getAttribute("aria-expanded") !== "true") return;
      if (e.key === "Escape") { setMenu(false); burger.focus(); }
      if (e.key === "Tab") {
        const items = [burger, ...$$("a", menu)];
        const i = items.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    });
    matchMedia("(min-width: 901px)").addEventListener("change", (m) => m.matches && setMenu(false));
  };

  // La página terminó de armarse (ver boot.js)
  const lista = () => {
    requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("is-loaded")));
    document.documentElement.classList.add("is-ready");
  };

  return { $, $$, esc, num, dec, money, waLink, esEnlace, tourBtn, iniciar, lista };
})();
