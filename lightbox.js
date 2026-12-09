// Lightbox: si apre solo su desktop cliccando l'immagine principale.
// Usa mainPicture e productGallery definiti in script.js (caricato prima).
const lightbox = document.getElementById("lightbox-gallery");

const lightboxGallery = createGallery({
  mainImage: document.getElementById("lightbox-main-picture"),
  thumbnails: document.querySelectorAll(".lightbox-small-picture"),
  previousButton: document.getElementById("lightbox-previous"),
  nextButton: document.getElementById("lightbox-next"),
});

function openLightbox() {
  if (!desktopQuery.matches) return;
  lightboxGallery.show(productGallery.current); // parte dalla foto già selezionata
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  lightbox.classList.add("hidden");
}

mainPicture.addEventListener("click", openLightbox);
document.getElementById("icon-close").addEventListener("click", closeLightbox);

// Chiusura con click sullo sfondo scuro o con il tasto Esc
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// Se la finestra scende sotto il breakpoint, il lightbox si chiude
desktopQuery.addEventListener("change", (e) => {
  if (!e.matches) closeLightbox();
});
