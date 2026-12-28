/* Página de un desarrollo (desarrollo.html?d=<slug>)
   Todo el contenido sale de window.DESARROLLOS (js/data.js). */
(() => {
  const { $, $$, esc, dec, waLink, tourBtn, iniciar, lista: paginaLista } = window.PE;
  const m2 = (n) => `${dec(n)} m²`;
  const ESTADOS = { construccion: "En construcción", preventa: "Pre-venta", lanzamiento: "Próximo lanzamiento" };

  /* Datos del desarrollo pedido */
  const slug = new URLSearchParams(location.search).get("d") || "";
  const lista = window.DESARROLLOS || [];
  // Sin ?d= se muestra el primero; con un nombre que no existe, el aviso de "no encontramos"
  const dev = slug ? lista.find((x) => x.slug === slug) : lista[0];
  const main = $("#contenido");
  const base = dev ? `img/desarrollos/${encodeURIComponent(dev.slug)}/` : "";
  const foto = (src, w) => `${base}${encodeURIComponent(src)}${w === 800 ? "-800" : ""}.jpg`;
  const plano = (src, thumb) => `${base}planos/${encodeURIComponent(src)}${thumb ? "-600" : ""}.jpg`;
  const pic = (src, alt, sizes, eager) =>
    `<img src="${foto(src, 1600)}" srcset="${foto(src, 800)} 800w, ${foto(src, 1600)} 1600w" sizes="${sizes}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

  /* Armado de la página */
  const render = (d) => {
    const msg = `¡Hola! Quiero información sobre el desarrollo ${d.nombre}.`;
    const estado = ESTADOS[d.estado];
    const avance = Number.isFinite(d.avance) ? Math.max(0, Math.min(100, d.avance)) : null;
    const tipos = [...new Set(d.unidades.map((u) => u.amb).filter(Boolean))].sort();
    const ambTxt = tipos.length ? `${tipos.join(tipos.length > 2 ? ", " : " y ").replace(/, (\d)$/, " y $1")} ambientes` : "";
    const datos = [
      ["Ubicación", d.direccion],
      ["Unidades", ambTxt],
      estado && ["Estado", estado],
      d.entrega && ["Entrega", d.entrega],
    ].filter(Boolean);

    document.title = `${d.nombre} · ${d.barrio} · Pavanel Egea Propiedades`;

    main.innerHTML = `
    <section class="dhero" aria-labelledby="devTitle">
      <div class="dhero__panel">
        <div class="dhero__content">
          <a class="dhero__back" href="index.html#desarrollos"><svg><use href="#i-arrow-l"/></svg>Desarrollos</a>
          ${estado ? `<span class="chip chip--sand">${esc(estado)}</span>` : ""}
          <h1 class="dhero__title" id="devTitle">${esc(d.nombre)}</h1>
          <p class="dhero__place"><svg><use href="#i-pin"/></svg>${esc(d.barrio)}</p>
          ${d.lema ? `<p class="dhero__lead">${esc(d.lema)}</p>` : ""}
          <div class="dhero__ctas">
            <a class="btn btn--wa btn--lg" data-wa-msg="${esc(msg)}" href="${esc(waLink(msg))}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg><span>Consultar por WhatsApp</span></a>
            <a class="btn btn--ghost btn--lg" href="#unidades"><span>Ver unidades</span></a>
          </div>
          ${tourBtn(d.tour)}
        </div>
        <div class="floors dhero__floors" aria-hidden="true"></div>
      </div>
      <button type="button" class="dhero__media" data-lb="fotos" data-i="0" aria-label="Ver las fotos de ${esc(d.nombre)}">
        ${pic(d.portada || d.fotos[0].src, "", "(max-width: 900px) 100vw, 58vw", true)}
        <span class="dhero__count"><svg><use href="#i-photos"/></svg>${d.fotos.length} fotos</span>
      </button>
    </section>

    <nav class="dtabs" aria-label="Secciones del desarrollo">
      <div class="wrap dtabs__in">
        <a href="#proyecto">El proyecto</a>
        <a href="#galeria">Galería</a>
        <a href="#unidades">Unidades</a>
        <a href="#planos">Planos</a>
        <a href="#ubicacion">Ubicación</a>
      </div>
    </nav>

    <section class="section dsec" id="proyecto" aria-labelledby="pTitle">
      <div class="wrap dproj">
        <div>
          <h2 class="h2" id="pTitle">El proyecto</h2>
          <p class="head__lead">${esc(d.resumen)}</p>
          ${(d.descripcion || []).map((p) => `<p class="dproj__p">${esc(p)}</p>`).join("")}
        </div>
        <aside class="dfacts" aria-label="Datos principales">
          <dl>${datos.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          ${avance !== null ? `
          <div class="progress">
            <div class="progress__top"><span>Avance de obra</span><b>${avance}%</b></div>
            <div class="progress__bar" role="progressbar" aria-valuenow="${avance}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance de obra"><i data-p="${avance / 100}"></i></div>
          </div>` : ""}
          <h3 class="dfacts__h">Qué ofrece</h3>
          <ul class="feats feats--col" role="list">${(d.amenities || []).map((a) => `<li><svg><use href="#i-check"/></svg>${esc(a)}</li>`).join("")}</ul>
        </aside>
      </div>
    </section>

    <section class="section section--tint dsec" id="galeria" aria-labelledby="gTitle">
      <div class="wrap">
        <div class="dsec__head">
          <h2 class="h2" id="gTitle">Galería</h2>
          <button type="button" class="btn btn--ghost-dark" data-lb="fotos" data-i="0"><svg><use href="#i-photos"/></svg><span>Ver las ${d.fotos.length} fotos</span></button>
        </div>
        <ul class="dgal" role="list">
          ${d.fotos.slice(0, 5).map((f, i) => `
          <li><button type="button" class="dgal__item" data-lb="fotos" data-i="${i}">
            ${pic(f.src, f.titulo, i === 0 ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 50vw, 25vw")}
            ${i === 4 && d.fotos.length > 5 ? `<span class="dgal__more">+${d.fotos.length - 5} fotos</span>` : `<span class="dgal__cap">${esc(f.titulo)}</span>`}
          </button></li>`).join("")}
        </ul>
      </div>
    </section>

    <section class="section dsec" id="unidades" aria-labelledby="uTitle">
      <div class="wrap">
        <div class="dsec__head">
          <div>
            <h2 class="h2" id="uTitle">Unidades</h2>
            <p class="head__lead">Superficies según el brochure del proyecto. Consultá disponibilidad y precio de cada unidad.</p>
          </div>
        </div>
        ${tipos.length > 1 ? `
        <div class="seg dseg" role="radiogroup" aria-label="Filtrar por ambientes">
          <span class="seg__ind" aria-hidden="true"></span>
          <button type="button" role="radio" aria-checked="true" data-amb="todas">Todas</button>
          ${tipos.map((t) => `<button type="button" role="radio" aria-checked="false" data-amb="${t}">${t} amb.</button>`).join("")}
        </div>` : ""}
        <p class="filters__count" id="uCount" aria-live="polite"></p>
        <ul class="dunits" id="uList" role="list">
          ${d.unidades.map((u, i) => `
          <li class="dunit" data-amb="${esc(u.amb)}">
            <button type="button" class="dunit__plan" data-lb="unidades" data-i="${i}" aria-label="Ver plano: ${esc(u.titulo)}, ${esc(u.piso)}">
              <img src="${plano(u.plano, true)}" alt="" loading="lazy">
            </button>
            <div class="dunit__body">
              <h3 class="dunit__title">${esc(u.titulo)}</h3>
              <p class="dunit__floor">${esc(u.piso)}</p>
              <dl class="dunit__m2">
                <div><dt>Cubierta</dt><dd>${m2(u.cubierta)}</dd></div>
                ${u.expansion ? `<div><dt>Expansión</dt><dd>${m2(u.expansion)}</dd></div>` : ""}
                <div class="is-total"><dt>Total</dt><dd>${m2(u.total)}${u.extra ? ` <small>${esc(u.extra)}</small>` : ""}</dd></div>
              </dl>
              <div class="dunit__ctas">
                <button type="button" class="dunit__link" data-lb="unidades" data-i="${i}">Ver plano</button>
                ${(() => { const um = `¡Hola! Quiero información sobre la unidad "${u.titulo}" (${u.piso}) de ${d.nombre}.`;
                  return `<a class="prop__ask" data-wa-msg="${esc(um)}" href="${esc(waLink(um))}" target="_blank" rel="noopener" aria-label="Consultar por WhatsApp: ${esc(u.titulo)}, ${esc(u.piso)}"><svg><use href="#i-wa"/></svg>Consultar</a>`; })()}
              </div>
            </div>
          </li>`).join("")}
        </ul>
      </div>
    </section>

    <section class="section section--tint dsec" id="planos" aria-labelledby="plTitle">
      <div class="wrap">
        <div class="dsec__head"><h2 class="h2" id="plTitle">Planos</h2></div>
        <ul class="dplans" role="list">
          ${(d.planos || []).map((p, i) => `
          <li><button type="button" class="dplan" data-lb="planos" data-i="${i}">
            <img src="${plano(p.src, true)}" alt="" loading="lazy">
            <span>${esc(p.titulo)}</span>
          </button></li>`).join("")}
        </ul>
      </div>
    </section>

    <section class="section dsec" id="ubicacion" aria-labelledby="ubTitle">
      <div class="wrap dloc">
        <div>
          <h2 class="h2" id="ubTitle">Ubicación</h2>
          <p class="dloc__addr"><svg><use href="#i-pin"/></svg>${esc(d.direccion)}</p>
          ${d.cercania?.length ? `<h3 class="dfacts__h">Cerca de</h3><ul class="tags" role="list">${d.cercania.map((c) => `<li class="tag">${esc(c)}</li>`).join("")}</ul>` : ""}
          <a class="btn btn--navy" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(d.direccion)}" target="_blank" rel="noopener"><svg><use href="#i-pin"/></svg><span>Abrir en Google Maps</span></a>
        </div>
        ${d.mapa ? `<figure class="dloc__map">${pic(d.mapa, `Mapa de la zona de ${d.nombre}`, "(max-width: 900px) 100vw, 50vw")}</figure>` : ""}
      </div>
    </section>

    <section class="section section--contact dsec" id="contacto-dev" aria-labelledby="cTitle">
      <div class="wrap dcta">
        <div>
          <h2 class="h2" id="cTitle">¿Te interesa ${esc(d.nombre)}?</h2>
          <p class="head__lead">Escribinos y te pasamos disponibilidad, precios y formas de pago.</p>
        </div>
        <div class="dcta__btns">
          <a class="btn btn--wa btn--lg" data-wa-msg="${esc(msg)}" href="${esc(waLink(msg))}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg><span>Consultar por WhatsApp</span></a>
          <a class="btn btn--ghost btn--lg" href="index.html?consulta=${encodeURIComponent(d.slug)}#contacto"><span>Dejar mi consulta por escrito</span></a>
        </div>
        ${d.nota ? `<p class="dcta__note">${esc(d.nota)}</p>` : ""}
      </div>
    </section>`;

    $$("[data-p]", main).forEach((el) => el.style.setProperty("--p", el.dataset.p));
  };

  if (!dev) {
    main.innerHTML = `<section class="section"><div class="wrap"><h1 class="h2">No encontramos este desarrollo.</h1>
      <p class="head__lead">Puede que el enlace haya cambiado.</p><p class="dnf__cta"><a class="btn btn--navy" href="index.html#desarrollos"><span>Ver desarrollos</span></a></p></div></section>`;
  } else {
    render(dev);
  }

  iniciar();
  if (!dev) { paginaLista(); return; }

  /* Subnavegación: marca la sección visible */
  const tabs = $$(".dtabs a");
  const secObs = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    tabs.forEach((a) => {
      const on = a.getAttribute("href") === `#${en.target.id}`;
      a.classList.toggle("is-current", on);
      if (on) { a.setAttribute("aria-current", "true"); a.scrollIntoView({ block: "nearest", inline: "nearest" }); } else a.removeAttribute("aria-current");
    });
  }), { rootMargin: "-40% 0px -55% 0px" });
  // El encabezado también se observa: al volver arriba no queda ninguna sección marcada
  $$(".dhero, .dsec", main).forEach((s) => secObs.observe(s));

  /* Filtro de unidades por ambientes */
  const seg = $(".dseg"), units = $$(".dunit"), uCount = $("#uCount");
  const countUnits = () => {
    const n = units.filter((u) => !u.hidden).length;
    // Son planos y no unidades: un plano se repite en varios pisos y las terrazas son parte de otra unidad
    uCount.textContent = `${n} ${n === 1 ? "plano" : "planos"}`;
  };
  const placeInd = () => {
    if (!seg) return;
    const on = $('[aria-checked="true"]', seg), ind = $(".seg__ind", seg);
    ind.style.width = `${on.offsetWidth}px`;
    ind.style.transform = `translateX(${on.offsetLeft}px)`;
  };
  if (seg) {
    const sync = () => $$("button", seg).forEach((x) => (x.tabIndex = x.getAttribute("aria-checked") === "true" ? 0 : -1));
    sync();
    seg.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      $$("button", seg).forEach((x) => x.setAttribute("aria-checked", x === b));
      sync(); placeInd();
      units.forEach((u) => (u.hidden = b.dataset.amb !== "todas" && u.dataset.amb !== b.dataset.amb));
      countUnits();
    });
    seg.addEventListener("keydown", (e) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
      e.preventDefault();
      const btns = $$("button", seg), i = btns.findIndex((x) => x.getAttribute("aria-checked") === "true");
      const n = btns[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + btns.length) % btns.length];
      n.focus(); n.click();
    });
    addEventListener("resize", placeInd, { passive: true });
    document.fonts?.ready.then(placeInd);
    placeInd();
  }
  countUnits();

  /* Visor (fotos, planos de unidades y planos generales): js/visor.js */
  const sets = {
    fotos: dev.fotos.map((f) => ({ src: foto(f.src, 1600), srcset: `${foto(f.src, 800)} 800w, ${foto(f.src, 1600)} 1600w`, titulo: f.titulo })),
    unidades: dev.unidades.map((u) => ({ src: plano(u.plano), titulo: `${u.titulo} · ${u.piso}`, plano: true })),
    planos: (dev.planos || []).map((p) => ({ src: plano(p.src), titulo: p.titulo, plano: true })),
  };
  main.addEventListener("click", (e) => {
    const t = e.target.closest("[data-lb]");
    if (t) window.Visor?.open(sets[t.dataset.lb], +t.dataset.i || 0);
  });

  paginaLista();
})();
