/* Interacciones */
(() => {
  const S = window.SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Utilidades */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Todo lo que sale de data.js se escapa antes de entrar al HTML. Así, si mañana los datos
  // vienen de un sistema externo (Tokko u otro), un texto con código no se puede ejecutar.
  const isOwn = (src) => /^(https:\/\/|\/|\.|img\/)/.test(src);
  const img = (src, w = 1200) =>
    esc(isOwn(src) ? src : `https://images.unsplash.com/photo-${encodeURIComponent(src)}?auto=format&fit=crop&w=${w}&q=72`);

  // srcset para que cada pantalla baje la foto del tamaño que necesita
  const srcset = (src, widths) =>
    isOwn(src) ? "" : `srcset="${widths.map((w) => `${img(src, w)} ${w}w`).join(", ")}"`;

  // quien: "estudio" abre el WhatsApp del estudio jurídico; cualquier otro valor, el de la inmobiliaria
  const waLink = (msg, quien) => {
    const est = quien === "estudio";
    const num = String(est ? S.whatsappEstudio : S.whatsapp).replace(/\D/g, "");
    return `https://wa.me/${num}?text=${encodeURIComponent(msg || (est ? S.whatsappEstudioMensaje : S.whatsappMensaje))}`;
  };

  const money = (n, cur) => {
    const v = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 }).format(n);
    return cur === "USD" ? `USD ${v}` : `$ ${v}`;
  };
  const priceHTML = (p) =>
    `${money(p.precio, p.moneda)}${p.operacion === "alquiler" ? " <small>/ mes</small>" : ""}`;
  const cap = (s) => { const t = String(s ?? ""); return t.charAt(0).toUpperCase() + t.slice(1); };
  const tipoLabel = window.TIPOS || { departamento: "Departamento", casa: "Casa" };
  const tipoTxt = (t) => esc(tipoLabel[t] || cap(t));
  const num = (n) => Number(n) || 0;
  const dec = (n) => num(n).toLocaleString("es-AR", { maximumFractionDigits: 2 }); // 50,5 y no 50.5
  const plural = (n, uno, varios) => `${num(n)} ${num(n) === 1 ? uno : varios}`;
  const pct = (n) => Math.max(0, Math.min(100, num(n)));

  /* Enlaces de contacto */
  const wireContacts = (root = document) => {
    $$("[data-wa]", root).forEach((a) => {
      a.href = waLink(a.dataset.waMsg, a.dataset.wa);
      a.target = "_blank";
      a.rel = "noopener";
    });
    $$("[data-wa-num]", root).forEach((el) => (el.textContent = el.dataset.waNum === "estudio" ? S.whatsappEstudioTexto : S.whatsappTexto));
    $$("[data-ig]", root).forEach((a) => { if (/^https:\/\//.test(S.instagram)) a.href = S.instagram; });
    $$("[data-ig-user]", root).forEach((el) => (el.textContent = S.instagramUser));
    $$("[data-mail]", root).forEach((a) => (a.href = `mailto:${S.email}`));
    $$("[data-mail-text]", root).forEach((el) => (el.textContent = S.email));
  };
  wireContacts();
  $("#year").textContent = new Date().getFullYear();
  if (S.matricula) { $("#matricula").textContent = S.matricula; $("#matricula").hidden = false; }
  $$("[data-demo-note]").forEach((n) => (n.hidden = !S.datosDeEjemplo));
  // Con datos de ejemplo, que Google no la muestre. Se desactiva solo al poner datosDeEjemplo: false
  if (S.datosDeEjemplo) {
    const m = document.createElement("meta");
    m.name = "robots"; m.content = "noindex";
    document.head.append(m);
  }

  // Íconos decorativos: que los lectores de pantalla no los anuncien
  const hideIcons = (root = document) => $$("svg:not([aria-hidden])", root).forEach((s) => s.setAttribute("aria-hidden", "true"));
  hideIcons();

  /* Carga inicial */
  const loaded = () => document.documentElement.classList.add("is-loaded");
  requestAnimationFrame(() => requestAnimationFrame(loaded));
  setTimeout(loaded, 1200); // respaldo si la pestaña abre en segundo plano

  /* Nav */
  const nav = $("#nav");
  // Transparente arriba de todo; blanca apenas se baja, para que el texto del hero no pase por debajo del menú
  const paintNav = () => nav.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", paintNav, { passive: true });
  paintNav();

  const navLinks = $$(".nav__links a");
  const secObs = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => {
        const on = a.getAttribute("href") === `#${en.target.id}`;
        a.classList.toggle("is-current", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  ["inicio", "servicios", "propiedades", "desarrollos", "estudio", "contacto"].forEach((id) => secObs.observe(document.getElementById(id)));

  /* Menú mobile */
  const burger = $("#burger");
  const menu = $("#menu");
  const waFloat = $("#waFloat");
  // Mientras el menú está abierto, el resto de la página queda inerte (foco atrapado en el menú)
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
    // Tab circula entre el botón de cerrar y los enlaces del menú
    if (e.key === "Tab") {
      const items = [burger, ...$$("a", menu)];
      const i = items.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
      else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
    }
  });
  matchMedia("(min-width: 901px)").addEventListener("change", (m) => m.matches && setMenu(false));


  /* Reveal al entrar en pantalla */
  const revObs = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); revObs.unobserve(en.target); }
    }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  const observeReveal = (root = document) => $$(".reveal:not(.is-in), .dev:not(.is-in)", root).forEach((el) => revObs.observe(el));

  /* Propiedades y filtros */
  const PROPS = window.PROPIEDADES || [];
  const CAR = window.CARACTERISTICAS || {};
  const VACIO = { operacion: "todas", moneda: "todas", ambientes: "todos", tipo: "todos", zona: "todas", antiguedad: "todas", car: [] };
  const filters = { ...VACIO, car: [] };
  const conAnt = (p) => p.antiguedad !== null && p.antiguedad !== undefined && p.antiguedad !== "";
  const entre = (p, a, b) => conAnt(p) && num(p.antiguedad) >= a && num(p.antiguedad) <= b;
  // Rangos de antigüedad: solo se ofrecen los que tienen alguna propiedad
  const RANGOS = [
    { v: "estrenar", t: "A estrenar", ok: (p) => p.aEstrenar === true },
    { v: "0-5", t: "Hasta 5 años", ok: (p) => p.aEstrenar === true || entre(p, 0, 5) },
    { v: "6-10", t: "De 6 a 10 años", ok: (p) => entre(p, 6, 10) },
    { v: "11-20", t: "De 11 a 20 años", ok: (p) => entre(p, 11, 20) },
    { v: "20+", t: "Más de 20 años", ok: (p) => conAnt(p) && num(p.antiguedad) > 20 },
  ];
  const ambKey = (p) => (num(p.ambientes) >= 5 ? "5+" : String(num(p.ambientes)));
  const cumple = (p, fl = filters) =>
    (fl.operacion === "todas" || p.operacion === fl.operacion) &&
    (fl.moneda === "todas" || p.moneda === fl.moneda) &&
    (fl.ambientes === "todos" || ambKey(p) === fl.ambientes) &&
    (fl.tipo === "todos" || p.tipo === fl.tipo) &&
    (fl.zona === "todas" || p.zona === fl.zona) &&
    (fl.antiguedad === "todas" || !!RANGOS.find((r) => r.v === fl.antiguedad)?.ok(p)) &&
    fl.car.every((c) => (p.servicios || []).includes(c));
  const grid = $("#propGrid");
  const countEl = $("#propCount");
  const emptyEl = $("#propEmpty");

  const fotosDe = (x) => (Array.isArray(x.fotos) && x.fotos.length ? x.fotos : ["img/isotipo.png"]);
  const propCard = (p) => `
    <article class="prop is-entering" data-ref="${esc(p.ref)}">
      <div class="bezel"><div class="bezel__core">
        <div class="prop__media">
          <img src="${img(fotosDe(p)[0], 900)}" ${srcset(fotosDe(p)[0], [480, 720, 960])} sizes="(max-width: 640px) 92vw, (max-width: 1080px) 46vw, 400px" alt="${esc(p.titulo)}" loading="lazy" width="900" height="675">
          <div class="prop__chips">
            <span class="chip ${p.operacion === "venta" ? "chip--sand" : "chip--glass"}">${esc(cap(p.operacion))}</span>
            <span class="chip chip--glass"><svg><use href="#i-photos"/></svg>${fotosDe(p).length}<span class="sr-only"> ${fotosDe(p).length === 1 ? "foto" : "fotos"}</span></span>
          </div>
        </div>
        <div class="prop__body">
          <span class="prop__zone"><svg><use href="#i-pin"/></svg>${tipoTxt(p.tipo)} · ${esc(p.zona)}</span>
          <h3 class="prop__title"><a class="stretch" href="propiedad.html?ref=${encodeURIComponent(p.ref)}">${esc(p.titulo)}</a></h3>
          <div class="prop__specs">
            <span><svg><use href="#i-area"/></svg>${dec(p.m2)} m²</span>
            <span><svg><use href="#i-door"/></svg>${num(p.ambientes)} amb.</span>
            ${num(p.dormitorios) ? `<span><svg><use href="#i-bed"/></svg>${num(p.dormitorios)} dorm.</span>` : ""}
            <span><svg><use href="#i-bath"/></svg>${plural(p.banos, "baño", "baños")}</span>
          </div>
          <div class="prop__foot">
            <span class="price">${priceHTML(p)}</span>
            <a class="prop__ask" data-wa data-wa-msg="${esc(`¡Hola! Quiero consultar por la propiedad "${p.titulo}" (Ref. ${p.ref}).`)}" href="#" aria-label="Consultar por WhatsApp: ${esc(p.titulo)}">
              <svg><use href="#i-wa"/></svg>Consultar
            </a>
          </div>
        </div>
      </div></div>
    </article>`;

  const renderProps = (animate = true) => {
    const list = PROPS.filter((p) => cumple(p));
    const draw = () => {
      grid.innerHTML = list.map(propCard).join("");
      // Retardo en escalera: por JS y no en el HTML, porque la política de seguridad no admite estilos en línea
      $$(".prop", grid).forEach((c, i) => c.style.setProperty("--i", i));
      wireContacts(grid);
      hideIcons(grid);
      emptyEl.hidden = list.length > 0;
      const txt = `${list.length} ${list.length === 1 ? "propiedad" : "propiedades"}`;
      countEl.textContent = list.length === PROPS.length ? txt : `${txt} de ${PROPS.length}`;
      $("#filtrosVer span").textContent = list.length ? `Ver ${txt}` : "Sin resultados";
    };
    const current = $$(".prop", grid);
    if (animate && current.length && !reduced) {
      current.forEach((c) => c.classList.add("is-leaving"));
      setTimeout(draw, 220);
    } else draw();
  };

  /* Filtros desplegables
     Cada filtro es un botón que despliega su lista. Las opciones salen de las propiedades
     cargadas y muestran cuántas quedarían con los demás filtros elegidos. */
  const unicos = (fn) => [...new Set(PROPS.map(fn).filter((v) => v !== "" && v !== undefined && v !== null))];
  const ambs = unicos(ambKey).sort((a, b) => parseInt(a) - parseInt(b));
  const cars = Object.keys(CAR).filter((k) => PROPS.some((p) => (p.servicios || []).includes(k)));
  const NOMBRE_OP = { venta: "Venta", alquiler: "Alquiler" }, NOMBRE_MON = { ARS: "Pesos", USD: "Dólares" };
  const DEFS = [
    { k: "operacion", t: "Operación", todo: "Todas", ops: unicos((p) => p.operacion).map((v) => [v, NOMBRE_OP[v] || cap(v)]) },
    { k: "tipo", t: "Tipo de propiedad", todo: "Todos los tipos", ops: unicos((p) => p.tipo).sort().map((v) => [v, tipoLabel[v] || cap(v)]) },
    { k: "zona", t: "Ubicación", todo: "Todas las ubicaciones", ops: unicos((p) => p.zona).sort((a, b) => a.localeCompare(b, "es")).map((v) => [v, v]) },
    { k: "ambientes", t: "Ambientes", todo: "Todos", ops: ambs.map((v) => [v, v === "5+" ? "5 o más ambientes" : `${v} ${v === "1" ? "ambiente" : "ambientes"}`]) },
    { k: "moneda", t: "Moneda", todo: "Todas", ops: unicos((p) => p.moneda).map((v) => [v, NOMBRE_MON[v] || v]) },
    { k: "antiguedad", t: "Antigüedad", todo: "Cualquiera", ops: RANGOS.filter((r) => PROPS.some(r.ok)).map((r) => [r.v, r.t]) },
    { k: "car", t: "Características", multi: true, ops: cars.map((v) => [v, CAR[v]]) },
  ].filter((d) => d.ops.length);
  // Cuántas propiedades quedarían eligiendo esa opción, con el resto de los filtros como están
  const cuantas = (k, v) => PROPS.filter((p) => cumple(p, k === "car" ? { ...filters, car: [...new Set([...filters.car, v])] } : { ...filters, [k]: v })).length;

  const drops = $("#fdrops");
  drops.innerHTML = DEFS.map((d) => `
    <div class="fdrop" data-k="${d.k}">
      <button type="button" class="fdrop__btn" aria-expanded="false" aria-controls="fd-${d.k}">
        <span class="fdrop__name">${esc(d.t)}</span><span class="fdrop__val"></span>
        <svg class="fdrop__chev" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="fdrop__menu" id="fd-${d.k}" role="group" aria-label="${esc(d.t)}" hidden>
        ${d.multi ? "" : `<label class="fopt"><input type="radio" name="f-${d.k}" value="${VACIO[d.k]}"><span class="fopt__t">${esc(d.todo)}</span></label>`}
        ${d.ops.map(([v, t]) => `<label class="fopt"><input type="${d.multi ? "checkbox" : "radio"}" name="f-${d.k}" value="${esc(v)}"><span class="fopt__t">${esc(t)}</span><span class="fopt__n"></span></label>`).join("")}
      </div>
    </div>`).join("");

  // Pinta botones, marcas y cantidades según "filters"
  const pintar = () => {
    $$(".fdrop", drops).forEach((dd) => {
      const k = dd.dataset.k, d = DEFS.find((x) => x.k === k);
      const btn = $(".fdrop__btn", dd), val = $(".fdrop__val", dd);
      $$("input", dd).forEach((inp) => {
        inp.checked = k === "car" ? filters.car.includes(inp.value) : filters[k] === inp.value;
        const n = $(".fopt__n", inp.parentElement);
        if (!n) return;
        const c = cuantas(k, inp.value);
        n.textContent = c;
        // Sin resultados: se ve apagada y no se puede elegir (salvo que ya esté elegida)
        inp.disabled = !c && !inp.checked;
        inp.parentElement.classList.toggle("is-off", inp.disabled);
      });
      const elegido = k === "car" ? filters.car.length > 0 : filters[k] !== VACIO[k];
      val.textContent = k === "car"
        ? (filters.car.length === 1 ? CAR[filters.car[0]] : filters.car.length ? `${filters.car.length} elegidas` : "")
        : elegido ? (d.ops.find(([v]) => v === filters[k]) || [, ""])[1] : "";
      btn.classList.toggle("is-on", elegido);
      btn.setAttribute("aria-label", elegido ? `${d.t}: ${val.textContent}` : d.t);
    });
  };

  // Abrir y cerrar: uno por vez; Escape o un clic afuera lo cierran
  const cerrarDrops = (salvo) => $$(".fdrop", drops).forEach((dd) => {
    if (dd === salvo) return;
    $(".fdrop__btn", dd).setAttribute("aria-expanded", "false");
    $(".fdrop__menu", dd).hidden = true;
  });
  drops.addEventListener("click", (e) => {
    const btn = e.target.closest(".fdrop__btn");
    if (!btn) return;
    const dd = btn.parentElement, menu = $(".fdrop__menu", dd), abre = menu.hidden;
    cerrarDrops(dd);
    menu.hidden = !abre;
    btn.setAttribute("aria-expanded", abre);
    if (abre) {
      // Si no entra a la derecha de la pantalla, se abre hacia la izquierda
      menu.classList.remove("is-right");
      if (menu.getBoundingClientRect().right > innerWidth - 12) menu.classList.add("is-right");
      ($("input:checked", menu) || $("input:not(:disabled)", menu))?.focus({ preventScroll: true });
    }
  });
  drops.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const dd = e.target.closest(".fdrop");
    if (!dd || $(".fdrop__menu", dd).hidden) return;
    e.preventDefault(); e.stopPropagation(); // en el celular, que no cierre la hoja entera
    cerrarDrops(); $(".fdrop__btn", dd).focus();
  });
  document.addEventListener("pointerdown", (e) => { if (!e.target.closest(".fdrop")) cerrarDrops(); });
  drops.addEventListener("focusout", (e) => {
    const dd = e.target.closest(".fdrop");
    if (dd && e.relatedTarget && !dd.contains(e.relatedTarget)) cerrarDrops();
  });
  drops.addEventListener("change", (e) => {
    const inp = e.target, k = inp.closest(".fdrop").dataset.k;
    if (k === "car") filters.car = $$(`.fdrop[data-k="car"] input:checked`, drops).map((c) => c.value);
    else filters[k] = inp.value;
    aplicar();
  });
  // Elegir con el mouse o el dedo cierra la lista (con el teclado queda abierta para seguir con las flechas)
  drops.addEventListener("click", (e) => {
    const inp = e.target.closest('input[type="radio"]');
    if (inp && e.detail > 0) { cerrarDrops(); $(".fdrop__btn", inp.closest(".fdrop")).focus({ preventScroll: true }); }
  });

  // Cantidad de filtros activos, botón "Limpiar" y dirección de la página (para compartir la búsqueda)
  const activos = () => ["operacion", "moneda", "ambientes", "tipo", "zona", "antiguedad"].filter((k) => filters[k] !== VACIO[k]).length + filters.car.length;
  const URLKEYS = { operacion: "op", moneda: "mon", ambientes: "amb", tipo: "tipo", zona: "zona", antiguedad: "ant" };
  const syncEstado = () => {
    const n = activos();
    $("#filtrosN").textContent = n; $("#filtrosN").hidden = !n;
    $("#filtrosAbrir").setAttribute("aria-label", n ? `Filtrar, ${n} ${n === 1 ? "filtro activo" : "filtros activos"}` : "Filtrar");
    $("#filtrosLimpiar").hidden = !n;
    const q = new URLSearchParams(location.search);
    for (const [k, u] of Object.entries(URLKEYS)) filters[k] !== VACIO[k] ? q.set(u, filters[k]) : q.delete(u);
    filters.car.length ? q.set("car", filters.car.join(",")) : q.delete("car");
    // La página de cada propiedad usa esto para volver al listado con los mismos filtros
    const soloFiltros = new URLSearchParams([...q].filter(([k]) => k === "car" || Object.values(URLKEYS).includes(k))).toString();
    try { sessionStorage.setItem("pe-busqueda", soloFiltros ? `?${soloFiltros}` : ""); } catch (e) { /* sin almacenamiento, "Volver" muestra todo */ }
    const qs = q.toString();
    history.replaceState(null, "", location.pathname + (qs ? `?${qs}` : "") + location.hash);
    pintar();
  };
  const aplicar = (animate = true) => { syncEstado(); renderProps(animate); };
  const limpiar = () => { Object.assign(filters, VACIO, { car: [] }); cerrarDrops(); aplicar(); };
  $("#filtrosLimpiar").addEventListener("click", limpiar);
  $$("[data-limpiar]").forEach((b) => b.addEventListener("click", limpiar));

  // Búsqueda guardada en la dirección: solo se aceptan valores que existen entre las opciones
  {
    const q = new URLSearchParams(location.search);
    for (const [k, u] of Object.entries(URLKEYS)) {
      const v = q.get(u), d = DEFS.find((x) => x.k === k);
      if (v && d?.ops.some(([o]) => o === v)) filters[k] = v;
    }
    filters.car = (q.get("car") || "").split(",").filter((c) => cars.includes(c));
  }

  /* Celular: los filtros se abren en una hoja inferior; adentro cada uno se despliega como lista */
  const fpanel = $("#filtrosPanel"), fdlg = $("#filtrosDlg"), abrir = $("#filtrosAbrir"), fwrap = $("#filtros");
  const mqFiltros = matchMedia("(max-width: 640px)");
  abrir.addEventListener("click", () => {
    cerrarDrops();
    fdlg.append(fpanel);
    fdlg.showModal();
    document.documentElement.classList.add("no-scroll");
  });
  fdlg.addEventListener("close", () => {
    cerrarDrops();
    fwrap.append(fpanel);
    document.documentElement.classList.remove("no-scroll");
    if (mqFiltros.matches) abrir.focus({ preventScroll: true });
  });
  fdlg.addEventListener("click", (e) => { if (e.target === fdlg) fdlg.close(); });
  $("#filtrosCerrar").addEventListener("click", () => fdlg.close());
  $("#filtrosVer").addEventListener("click", () => {
    fdlg.close();
    $("#propGrid").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  });
  mqFiltros.addEventListener("change", (m) => { if (!m.matches && fdlg.open) fdlg.close(); });

  syncEstado();
  renderProps(false);

  /* Desarrollos */
  const devList = $("#devList");
  const ESTADOS = { construccion: "En construcción", preventa: "Pre-venta", lanzamiento: "Próximo lanzamiento" };
  const devUrl = (d) => `desarrollo.html?d=${encodeURIComponent(d.slug)}`;
  const devImg = (d, w) => `img/desarrollos/${encodeURIComponent(d.slug)}/${encodeURIComponent(d.portada || d.fotos?.[0]?.src || "")}${w === 800 ? "-800" : ""}.jpg`;
  const devAmb = (d) => {
    const t = [...new Set((d.unidades || []).map((u) => u.amb).filter(Boolean))].sort();
    return t.length ? `${t.join(", ").replace(/, (\d+)$/, " y $1")} ambientes` : "";
  };
  const devCard = (d) => {
    const estado = ESTADOS[d.estado];
    const avance = Number.isFinite(d.avance) ? pct(d.avance) : null;
    const msg = `¡Hola! Quiero información sobre el desarrollo ${d.nombre}.`;
    return `
    <article class="dev">
      <a class="dev__media" href="${devUrl(d)}" tabindex="-1" aria-hidden="true">
        <img src="${devImg(d, 1600)}" srcset="${devImg(d, 800)} 800w, ${devImg(d, 1600)} 1600w" sizes="(max-width: 900px) 94vw, 56vw" alt="" loading="lazy">
        ${estado ? `<span class="chip chip--glass">${esc(estado)}</span>` : ""}
        <span class="dev__photos"><svg><use href="#i-photos"/></svg>${(d.fotos || []).length} fotos</span>
      </a>
      <div class="dev__body">
        <div>
          <h3 class="dev__name">${esc(d.nombre)}</h3>
          <p class="dev__loc"><svg><use href="#i-pin"/></svg>${esc(d.barrio)}</p>
        </div>
        <p class="dev__text">${esc(d.resumen)}</p>
        <dl class="dev__facts">
          <div><dt>Unidades</dt><dd>${esc(devAmb(d))}</dd></div>
          <div><dt>${d.entrega ? "Entrega" : "Dirección"}</dt><dd>${esc(d.entrega || d.direccion.split(",")[0])}</dd></div>
        </dl>
        ${avance !== null ? `
        <div class="progress">
          <div class="progress__top"><span>Avance de obra</span><b>${avance}%</b></div>
          <div class="progress__bar" role="progressbar" aria-valuenow="${avance}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance de obra de ${esc(d.nombre)}"><i data-p="${avance / 100}"></i></div>
        </div>` : ""}
        <div class="dev__ctas">
          <a class="btn btn--sand" href="${devUrl(d)}">
            <span>Ver el desarrollo<span class="sr-only"> ${esc(d.nombre)}</span></span>
          </a>
          <a class="btn btn--ghost-dark" data-wa data-wa-msg="${esc(msg)}" href="#">
            <span>Consultar<span class="sr-only"> por ${esc(d.nombre)} en WhatsApp</span></span>
          </a>
        </div>
      </div>
    </article>`;
  };
  devList.innerHTML = window.DESARROLLOS.map(devCard).join("");
  $$("[data-p]", devList).forEach((el) => el.style.setProperty("--p", el.dataset.p));
  hideIcons(devList);
  wireContacts(devList);
  observeReveal();

  /* Formulario */
  const form = $("#form");
  const fields = $("#formFields");
  const ok = $("#formOk");
  const err = $("#formErr");
  const btn = $("#formBtn");
  const motivo = $("#f-motivo");
  const msgEl = $("#f-msg");

  const demoNote = $("#formDemoNote");
  demoNote.hidden = !S.formDemo;
  const showFields = () => { ok.hidden = true; fields.hidden = false; };

  let autoMsg = ""; // último texto puesto por la web: se puede reemplazar sin pisar lo que escribió la persona
  function prefillForm(m, msg) {
    showFields();
    if (m) motivo.value = m;
    const current = msgEl.value.trim();
    if (msg && (!current || current === autoMsg)) { msgEl.value = msg + " "; autoMsg = msg; }
    setTimeout(() => {
      $("#contacto").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      setTimeout(() => $("#f-nombre").focus({ preventScroll: true }), 700);
    }, 300);
  }
  const pedido = new URLSearchParams(location.search).get("consulta");
  const devPedido = pedido && window.DESARROLLOS.find((d) => d.slug === pedido);
  const propPedida = pedido && PROPS.find((p) => p.ref === pedido);
  if (devPedido) prefillForm("Desarrollos / inversión", `Quiero información sobre el desarrollo ${devPedido.nombre}.`);
  if (propPedida) prefillForm(propPedida.operacion === "venta" ? "Comprar una propiedad" : "Alquilar una propiedad", `Me interesa la propiedad "${propPedida.titulo}" (Ref. ${propPedida.ref}).`);
  $$("[data-motivo]").forEach((a) => a.addEventListener("click", () => { motivo.value = a.dataset.motivo; }));

  const REGLAS = [
    ["#f-nombre", (v) => v.length > 1, "Escribí tu nombre y apellido."],
    ["#f-email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), "Escribí un email válido, por ejemplo nombre@correo.com."],
    ["#f-msg", (v) => v.length > 3, "Contanos en qué te podemos ayudar."],
  ];
  // Cada campo con error lleva su propio mensaje: no alcanza con cambiarle el color al borde
  const setFieldError = (el, text) => {
    const p = $(`#${el.id}-err`);
    if (!p) return;
    el.closest(".field").classList.toggle("is-invalid", !!text);
    p.textContent = text; p.hidden = !text;
    if (text) { el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", p.id); }
    else { el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); }
  };
  const validate = () => {
    const bad = REGLAS.filter(([s, test, text]) => {
      const el = $(s), good = test(el.value.trim());
      setFieldError(el, good ? "" : text);
      return !good;
    });
    if (bad.length) $(bad[0][0]).focus();
    return bad.length;
  };
  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") setFieldError(e.target, "");
  });

  let sending = false;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return; // evita envíos dobles (doble clic o Enter repetido)
    err.hidden = true;
    const n = validate();
    if (n) {
      err.textContent = n === 1 ? "Falta completar un campo." : `Falta completar ${n} campos.`;
      err.hidden = false;
      return;
    }
    sending = true;
    btn.setAttribute("aria-disabled", "true");
    btn.classList.add("is-loading");
    btn.querySelector("span").textContent = "Enviando…";
    try {
      if (S.formDemo) {
        await new Promise((r) => setTimeout(r, 900));
      } else {
        const stop = new AbortController();
        const limit = setTimeout(() => stop.abort(), 20000);
        const res = await fetch(S.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" }, signal: stop.signal }).finally(() => clearTimeout(limit));
        const data = await res.json().catch(() => null);
        // Solo se da por enviada si el servidor lo confirma
        if (!res.ok || data?.ok !== true) throw Object.assign(new Error("send"), { mensaje: data?.mensaje });
      }
      if (S.formDemo) {
        $("#formOkTitle").textContent = "Así se va a ver la confirmación.";
        $("#formOkText").textContent = "Modo demostración: esta consulta no se envió.";
      }
      fields.hidden = true;
      ok.hidden = false;
      form.reset();
      autoMsg = "";
      $("#formOkTitle").focus();
    } catch (x) {
      const a = document.createElement("a");
      Object.assign(a, { href: waLink("", motivo.value === "Asesoría legal" ? "estudio" : ""), target: "_blank", rel: "noopener", textContent: "escribinos por WhatsApp" });
      err.replaceChildren(`${x?.mensaje || "No pudimos enviar tu consulta."} Probá de nuevo o `, a, ".");
      err.hidden = false;
    } finally {
      sending = false;
      btn.removeAttribute("aria-disabled");
      btn.classList.remove("is-loading");
      btn.querySelector("span").textContent = "Enviar consulta";
    }
  });
  $("#formAgain").addEventListener("click", () => { showFields(); $("#f-nombre").focus(); });

  /* WhatsApp flotante: aviso breve */
  if (finePointer) {
    setTimeout(() => {
      if (scrollY > 80) return; // más abajo taparía el botón de una tarjeta
      const hide = () => waFloat.classList.remove("show-tip");
      waFloat.classList.add("show-tip");
      setTimeout(hide, 5000);
      addEventListener("scroll", hide, { once: true, passive: true });
    }, 4500);
  }

  document.documentElement.classList.add("is-ready"); // ver boot.js
})();
