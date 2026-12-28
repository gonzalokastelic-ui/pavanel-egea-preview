/* Visor de fotos a pantalla completa
   Lo usan la página de cada propiedad y la de cada desarrollo.
   Uso: Visor.open([{ src, srcset?, titulo, plano? }], indice) */
window.Visor = (() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let lb, track, title, count, live, prev, next, full;
  let cur = [], idx = 0, lastFocus = null, teniaNoScroll = false, st;

  // El visor se crea la primera vez que se usa
  const crear = () => {
    lb = document.createElement("dialog");
    lb.className = "lb";
    lb.setAttribute("aria-labelledby", "lbTitle");
    lb.innerHTML = `
      <div class="lb__top">
        <p class="lb__title" id="lbTitle"></p>
        <span class="lb__count" aria-hidden="true"></span>
        <a class="lb__full" href="#" target="_blank" rel="noopener">Ver en tamaño completo</a>
        <button type="button" class="lb__close" aria-label="Cerrar"><svg aria-hidden="true"><use href="#i-close"/></svg></button>
      </div>
      <div class="lb__track" role="group" aria-label="Imágenes" tabindex="0"></div>
      <button type="button" class="lb__nav lb__nav--prev" aria-label="Imagen anterior"><svg aria-hidden="true"><use href="#i-arrow-l"/></svg></button>
      <button type="button" class="lb__nav lb__nav--next" aria-label="Imagen siguiente"><svg aria-hidden="true"><use href="#i-arrow-r"/></svg></button>
      <span class="sr-only" aria-live="polite"></span>`;
    document.body.append(lb);
    track = lb.querySelector(".lb__track"); title = lb.querySelector(".lb__title"); count = lb.querySelector(".lb__count");
    live = lb.querySelector(".sr-only"); prev = lb.querySelector(".lb__nav--prev"); next = lb.querySelector(".lb__nav--next");
    full = lb.querySelector(".lb__full");

    lb.querySelector(".lb__close").addEventListener("click", () => lb.close());
    prev.addEventListener("click", () => go(idx - 1));
    next.addEventListener("click", () => go(idx + 1));
    // Clic en el fondo oscuro (fuera de la imagen) cierra
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb__slide")) lb.close(); });
    lb.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      go(idx + (e.key === "ArrowRight" ? 1 : -1));
    });
    // Deslizar con el dedo: al frenar, se toma la foto que quedó a la vista
    track.addEventListener("scroll", () => {
      clearTimeout(st);
      st = setTimeout(() => { if (track.clientWidth) { idx = Math.round(track.scrollLeft / track.clientWidth); update(); } }, 80);
    }, { passive: true });
    lb.addEventListener("close", () => {
      if (!teniaNoScroll) document.documentElement.classList.remove("no-scroll");
      track.innerHTML = "";
      lastFocus?.focus?.({ preventScroll: true });
    });
  };

  const update = () => {
    const it = cur[idx];
    title.textContent = it.titulo;
    count.textContent = `${idx + 1} / ${cur.length}`;
    full.href = it.src; // abre la imagen sola: en el celular se puede ampliar con los dedos
    live.textContent = `${it.titulo}. Imagen ${idx + 1} de ${cur.length}`;
    prev.setAttribute("aria-disabled", idx === 0);
    next.setAttribute("aria-disabled", idx >= cur.length - 1);
  };
  const go = (i, smooth = true) => {
    idx = Math.max(0, Math.min(cur.length - 1, i));
    track.scrollTo({ left: track.clientWidth * idx, behavior: smooth && !reduced ? "smooth" : "auto" });
    update();
  };

  const open = (items, i = 0) => {
    if (!items?.length) return;
    if (!lb) crear();
    cur = items; lastFocus = document.activeElement;
    lb.classList.toggle("is-plan", !!items[0].plano);
    track.innerHTML = items.map((it, k) => `<figure class="lb__slide"><img src="${esc(it.src)}"${it.srcset ? ` srcset="${esc(it.srcset)}" sizes="100vw"` : ""} alt="${esc(it.titulo)}"${Math.abs(k - i) > 1 ? ' loading="lazy"' : ""}></figure>`).join("");
    prev.hidden = next.hidden = items.length < 2;
    teniaNoScroll = document.documentElement.classList.contains("no-scroll"); // puede abrirse sobre la ficha
    lb.showModal();
    document.documentElement.classList.add("no-scroll");
    requestAnimationFrame(() => go(i, false));
  };

  return { open };
})();
