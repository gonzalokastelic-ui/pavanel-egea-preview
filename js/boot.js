/* Se carga en el <head>, antes de pintar la página.
   Está en un archivo aparte (y no dentro del HTML) para que la política de seguridad
   pueda prohibir cualquier script escrito en la página. */
(() => {
  const root = document.documentElement;
  root.classList.add("js");

  // Si main.js no carga o falla, los textos que esperan su animación se muestran igual
  setTimeout(() => {
    if (!root.classList.contains("is-ready")) root.classList.remove("js");
  }, 4000);
})();
