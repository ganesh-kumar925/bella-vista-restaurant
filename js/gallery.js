/**
 * Bella Vista - Gallery Lightbox Module
 * Enables interactive lightbox preview with previous/next controls
 * and full keyboard navigation (Enter, Escape, ArrowLeft, ArrowRight).
 */

function initGalleryLightbox() {
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const modal = document.getElementById("lightbox-modal");
  const imgEl = document.getElementById("lightbox-img");
  const captionEl = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (!modal || !imgEl || !captionEl || galleryItems.length === 0) return;

  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const figure = galleryItems[currentIndex];
    const sourceImg = figure.querySelector("img");
    const heading = figure.querySelector("h3");

    if (sourceImg) {
      imgEl.src = sourceImg.src;
      imgEl.alt = sourceImg.alt;
    }
    captionEl.textContent = heading ? heading.textContent : "";
  }

  function openLightbox(index) {
    showSlide(index);
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  function closeLightbox() {
    if (modal.classList.contains("hidden")) return;
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(index);
      }
    });
  });

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => showSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => showSlide(currentIndex + 1));

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (modal.classList.contains("hidden")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (event.key === "ArrowRight") showSlide(currentIndex + 1);
  });
}

window.initGalleryLightbox = initGalleryLightbox;
