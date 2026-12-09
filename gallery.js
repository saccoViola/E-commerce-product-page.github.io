// Breakpoint condiviso: deve coincidere con @media (max-width: 600px) in media-query.css
const desktopQuery = window.matchMedia("(min-width: 601px)");

/**
 * Crea una galleria immagini con miniature e frecce avanti/indietro.
 * Ogni miniatura ha come fratello precedente l'<img> grande nascosta da cui prendere la src.
 * I listener vengono registrati una sola volta: lo stato è l'indice "current".
 */
function createGallery({ mainImage, thumbnails, previousButton, nextButton }) {
  const sources = Array.from(thumbnails, (thumb) => thumb.previousElementSibling.src);
  let current = 0;

  function show(index) {
    current = Math.min(Math.max(index, 0), sources.length - 1);
    mainImage.src = sources[current];

    thumbnails.forEach((thumb, i) => thumb.classList.toggle("is-selected", i === current));

    if (previousButton) {
      previousButton.style.visibility = current === 0 ? "hidden" : "visible";
    }
    if (nextButton) {
      nextButton.style.visibility = current === sources.length - 1 ? "hidden" : "visible";
    }
  }

  thumbnails.forEach((thumb, i) => thumb.addEventListener("click", () => show(i)));
  previousButton?.addEventListener("click", () => show(current - 1));
  nextButton?.addEventListener("click", () => show(current + 1));

  show(0);

  return {
    show,
    get current() {
      return current;
    },
  };
}
