/* Página de una propiedad (propiedad.html?ref=PE-01)
   Todo el contenido sale de window.PROPIEDADES (js/data.js).
   Si un dato no está cargado, la página lo omite. */
(() => {
  const { $, $$, esc, num, dec, money, waLink, esEnlace, tourBtn, iniciar, lista } = window.PE;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const main = $("#contenido");
  const cap = (s) => { const t = String(s ?? ""); return t.charAt(0).toUpperCase() + t.slice(1); };

  /* Propiedad pedida */
  const ref = (new URLSearchParams(location.search).get("ref") || "").toUpperCase();
  const p = (window.PROPIEDADES || []).find((x) => String(x.ref).toUpperCase() === ref);

  // Volver al listado con los filtros que la persona tenía puestos (los guarda js/main.js)
  let busqueda = "";
  try { busqueda = sessionStorage.getItem("pe-busqueda") || ""; } catch (e) { /* sin almacenamiento: vuelve al listado completo */ }
  const volver = `index.html${/^\?[\w=&%.+-]+$/.test(busqueda) ? busqueda : ""}#propiedades`;

  if (!p) {
    document.title = "Propiedad no disponible · Pavanel Egea Propiedades";
    main.innerHTML = `<section class="pnf"><div class="wrap"><h1 class="h2">Esta propiedad no está disponible.</h1>
      <p class="head__lead">Puede que ya se haya alquilado o vendido, o que el enlace haya cambiado.</p>
      <p class="pnf__cta"><a class="btn btn--navy" href="${esc(volver)}"><span>Ver propiedades disponibles</span></a></p></div></section>`;
    iniciar(); lista();
    return;
  }

  /* Datos */
  const tipo = (window.TIPOS || {})[p.tipo] || cap(p.tipo);
  const fotos = Array.isArray(p.fotos) && p.fotos.length ? p.fotos : ["img/isotipo.png"];
  const planos = Array.isArray(p.planos) ? p.planos : [];
  const lugar = [p.direccion, p.zona].filter(Boolean).join(", ");
  const msg = `¡Hola! Quiero consultar por la propiedad "${p.titulo}" (Ref. ${p.ref}).`;
  const plural = (n, uno, varios) => (num(n) === 1 ? uno : varios);
  const antig = p.aEstrenar ? "A estrenar" : (p.antiguedad || p.antiguedad === 0) ? `${num(p.antiguedad)} ${plural(p.antiguedad, "año", "años")}` : "";
  const datos = [
    num(p.m2) && ["i-area", `${dec(p.m2)} m²`, "Superficie total"],
    num(p.cubierta) && ["i-area", `${dec(p.cubierta)} m²`, "Superficie cubierta"],
    num(p.ambientes) && ["i-door", num(p.ambientes), plural(p.ambientes, "Ambiente", "Ambientes")],
    num(p.dormitorios) && ["i-bed", num(p.dormitorios), plural(p.dormitorios, "Dormitorio", "Dormitorios")],
    num(p.banos) && ["i-bath", num(p.banos), plural(p.banos, "Baño", "Baños")],
    antig && ["i-key", antig, "Antigüedad"],
  ].filter(Boolean);

  document.title = `${p.titulo} · ${p.zona} · Pavanel Egea Propiedades`;
  $('meta[name="description"]').content = `${cap(p.operacion)} · ${p.titulo}, ${p.zona}. ${money(p.precio, p.moneda)}${p.operacion === "alquiler" ? " por mes" : ""}. ${dec(p.m2)} m². Ref. ${p.ref}.`;
  const canon = document.createElement("link");
  canon.rel = "canonical"; canon.href = `https://pavanelegea.com/propiedad.html?ref=${encodeURIComponent(p.ref)}`;
  document.head.append(canon);
  $(".nav__cta").href = `index.html?consulta=${encodeURIComponent(p.ref)}#contacto`;

  /* Armado de la página */
  main.innerHTML = `
  <div class="wrap pdet">
    <div class="pdet__top">
      <a class="pdet__back" href="${esc(volver)}"><svg><use href="#i-arrow-l"/></svg>Volver a las propiedades</a>
      <button type="button" class="pdet__share" id="compartir"><span aria-live="polite">Compartir</span></button>
    </div>

    <div class="pdet__grid">
      <section class="pdet__gal" aria-label="Fotos">
        <div class="gallery">
          <div class="gallery__track" id="galleryTrack" role="group" aria-label="Fotos de la propiedad">
            ${fotos.map((f, i) => `<button type="button" class="gallery__slide" data-i="${i}" aria-label="Ampliar foto ${i + 1} de ${fotos.length}"><img src="${esc(f)}" alt=""${i ? ' loading="lazy"' : ' fetchpriority="high"'}></button>`).join("")}
          </div>
          <button type="button" class="gallery__nav gallery__nav--prev" id="galPrev" aria-label="Foto anterior"><svg><use href="#i-arrow-l"/></svg></button>
          <button type="button" class="gallery__nav gallery__nav--next" id="galNext" aria-label="Foto siguiente"><svg><use href="#i-arrow-r"/></svg></button>
          <span class="gallery__count" id="galCount" aria-hidden="true"></span>
          <span class="gallery__zoom" aria-hidden="true">Ampliar</span>
          <span class="sr-only" id="galLive" aria-live="polite"></span>
        </div>
        ${fotos.length > 1 ? `<div class="gallery__thumbs" id="galThumbs">${fotos.map((f, i) => `<button type="button" data-i="${i}" aria-label="Ver foto ${i + 1}"><img src="${esc(f)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      </section>

      <div class="pdet__side">
        <div class="pinfo">
          <div class="pinfo__chips">
            <span class="chip ${p.operacion === "venta" ? "chip--sand" : "chip--navy"}">${esc(cap(p.operacion))}</span>
            <span class="chip chip--line">${esc(tipo)}</span>
            <span class="chip chip--line">Ref. ${esc(p.ref)}</span>
          </div>
          <h1 class="pinfo__title">${esc(p.titulo)}</h1>
          <p class="pinfo__place"><svg><use href="#i-pin"/></svg>${esc(p.zona)}</p>
          <div class="pinfo__money">
            <p class="pinfo__price">${num(p.precio) ? `${money(p.precio, p.moneda)}${p.operacion === "alquiler" ? " <small>/ mes</small>" : ""}` : "Consultar precio"}</p>
            ${num(p.expensas) ? `<p class="pinfo__exp">+ ${money(p.expensas, "ARS")} de expensas</p>` : ""}
          </div>
          <div class="pinfo__ctas">
            <a class="btn btn--wa btn--lg" data-wa data-wa-msg="${esc(msg)}" href="${esc(waLink(msg))}"><svg><use href="#i-wa"/></svg><span>Consultar por WhatsApp</span></a>
            <a class="btn btn--ghost-dark btn--lg" href="index.html?consulta=${encodeURIComponent(p.ref)}#contacto"><svg><use href="#i-mail"/></svg><span>Dejar mi consulta por escrito</span></a>
          </div>
          <div class="pinfo__tour">${tourBtn(p.tour)}
            ${esEnlace(p.video) ? `<a class="dtour" href="${esc(p.video)}" target="_blank" rel="noopener"><span class="dtour__ic"><svg><use href="#i-arrow"/></svg></span>Ver video</a>` : ""}</div>
        </div>
      </div>

      <div class="pdet__body">
        <section aria-labelledby="t-datos">
          <h2 class="pdet__h" id="t-datos">Datos de la propiedad</h2>
          <dl class="pdata">${datos.map(([ic, v, k]) => `<div><svg><use href="#${ic}"/></svg><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        </section>
        ${p.descripcion ? `<section aria-labelledby="t-desc"><h2 class="pdet__h" id="t-desc">Descripción</h2><p class="pdet__p">${esc(p.descripcion)}</p></section>` : ""}
        ${p.caracteristicas?.length ? `<section aria-labelledby="t-car"><h2 class="pdet__h" id="t-car">Características</h2>
          <ul class="feats pfeats" role="list">${p.caracteristicas.map((c) => `<li><svg><use href="#i-check"/></svg>${esc(c)}</li>`).join("")}</ul></section>` : ""}
        ${planos.length ? `<section aria-labelledby="t-plano"><h2 class="pdet__h" id="t-plano">${planos.length === 1 ? "Plano" : "Planos"}</h2>
          <div class="pplans">${planos.map((f, i) => `<button type="button" class="pplan" data-plano="${i}" aria-label="Ampliar plano${planos.length > 1 ? ` ${i + 1}` : ""}"><img src="${esc(f)}" alt="Plano de la propiedad" loading="lazy"></button>`).join("")}</div></section>` : ""}
        <section aria-labelledby="t-ubi">
          <h2 class="pdet__h" id="t-ubi">Ubicación</h2>
          <p class="pdet__addr"><svg><use href="#i-pin"/></svg>${esc(lugar)}</p>
          <a class="btn btn--navy" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`${lugar}, Buenos Aires, Argentina`)}" target="_blank" rel="noopener"><svg><use href="#i-pin"/></svg><span>Abrir en Google Maps</span></a>
        </section>
      </div>
    </div>
  </div>`;

  /* Galería: la foto entera, sin recortar */
  const track = $("#galleryTrack"), thumbs = $("#galThumbs"), prev = $("#galPrev"), next = $("#galNext");
  const count = $("#galCount"), live = $("#galLive");
  let idx = 0, st;
  const update = (anunciar = true) => {
    count.textContent = `${idx + 1} / ${fotos.length}`;
    // aria-disabled y no disabled: un botón deshabilitado pierde el foco y corta el recorrido con teclado
    prev.setAttribute("aria-disabled", idx === 0);
    next.setAttribute("aria-disabled", idx >= fotos.length - 1);
    const txt = `Foto ${idx + 1} de ${fotos.length}`;
    if (anunciar && live.textContent !== txt) live.textContent = txt;
    // Solo la foto a la vista se alcanza con Tab
    $$(".gallery__slide", track).forEach((b, i) => (b.tabIndex = i === idx ? 0 : -1));
    if (!thumbs) return;
    $$("button", thumbs).forEach((b, i) => b.setAttribute("aria-current", i === idx));
    const t = thumbs.children[idx];
    thumbs.scrollTo({ left: t.offsetLeft - (thumbs.clientWidth - t.offsetWidth) / 2, behavior: reduced ? "auto" : "smooth" });
  };
  const go = (i) => {
    idx = Math.max(0, Math.min(fotos.length - 1, i));
    track.scrollTo({ left: track.clientWidth * idx, behavior: reduced ? "auto" : "smooth" });
    update();
  };
  prev.hidden = next.hidden = fotos.length < 2;
  prev.addEventListener("click", () => go(idx - 1));
  next.addEventListener("click", () => go(idx + 1));
  thumbs?.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) go(+b.dataset.i); });
  $(".pdet__gal").addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const enFoto = document.activeElement.classList.contains("gallery__slide");
    go(idx + (e.key === "ArrowRight" ? 1 : -1));
    if (enFoto) $$(".gallery__slide", track)[idx].focus({ preventScroll: true });
  });
  track.addEventListener("scroll", () => {
    clearTimeout(st);
    st = setTimeout(() => {
      const i = Math.round(track.scrollLeft / (track.clientWidth || 1));
      if (i !== idx) { idx = i; update(); }
    }, 80);
  }, { passive: true });
  // Al girar el celular o cambiar el ancho, la foto elegida sigue centrada
  addEventListener("resize", () => track.scrollTo({ left: track.clientWidth * idx, behavior: "auto" }), { passive: true });
  update(false);

  const enVisor = fotos.map((f, i) => ({ src: f, titulo: `${p.titulo} · foto ${i + 1}` }));
  const planosVisor = planos.map((f, i) => ({ src: f, titulo: `${p.titulo} · plano${planos.length > 1 ? ` ${i + 1}` : ""}`, plano: true }));
  track.addEventListener("click", (e) => { const b = e.target.closest(".gallery__slide"); if (b) window.Visor?.open(enVisor, +b.dataset.i); });
  main.addEventListener("click", (e) => { const b = e.target.closest(".pplan"); if (b) window.Visor?.open(planosVisor, +b.dataset.plano); });

  /* Compartir: menú del celular o, si no hay, copia el enlace */
  const share = $("#compartir"), shareTxt = $("span", share);
  share.addEventListener("click", async () => {
    const url = `${location.origin}${location.pathname}?ref=${encodeURIComponent(p.ref)}`;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) { await navigator.share({ title: p.titulo, url }); return; }
      await navigator.clipboard.writeText(url);
      shareTxt.textContent = "Enlace copiado";
    } catch (e) {
      if (e?.name === "AbortError") return; // cerró el menú de compartir sin elegir
      shareTxt.textContent = "Copiá la dirección del navegador";
    }
    setTimeout(() => (shareTxt.textContent = "Compartir"), 3000);
  });

  // El botón flotante pregunta por esta propiedad y se esconde mientras el de la página está a la vista
  const flotante = $("#waFloat");
  flotante.dataset.waMsg = msg;
  new IntersectionObserver(([en]) => flotante.classList.toggle("is-spare", en.isIntersecting)).observe($(".pinfo .btn--wa"));
  iniciar();
  lista();
})();
