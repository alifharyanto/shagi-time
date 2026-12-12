(() => {
  const root = document.body.dataset.root || "..";
  const menu = Array.isArray(window.SHAGI_MENU) ? window.SHAGI_MENU : [];
  const grid = document.querySelector("[data-menu-grid]");
  const filterGroup = document.querySelector("[data-menu-filters]");
  const lightbox = document.querySelector("[data-lightbox]");
  if (!grid || !filterGroup || !lightbox) return;

  const lightboxImage = lightbox.querySelector("[data-lightbox-image]");
  const lightboxCaption = lightbox.querySelector("[data-lightbox-caption]");
  const lightboxFallback = lightbox.querySelector("[data-lightbox-fallback]");
  let visibleItems = menu.slice();
  let activeIndex = 0;
  let touchStartX = 0;
  let returnFocusTo = null;

  function showLightboxImage() {
    const item = visibleItems[activeIndex];
    if (!item) return;
    lightboxCaption.textContent = `${item.title} — ${item.caption}`;
    lightboxFallback.textContent = `FOTO MENU: ${item.title}`;
    lightboxFallback.hidden = false;
    lightboxImage.hidden = true;
    lightboxImage.alt = `${item.title}. ${item.caption}`;
    lightboxImage.onload = () => {
      lightboxImage.hidden = false;
      lightboxFallback.hidden = true;
    };
    lightboxImage.onerror = () => {
      lightboxImage.hidden = true;
      lightboxFallback.hidden = false;
    };
    if (item.image) lightboxImage.src = `${root}/${item.image.replace(/^\/+/, "")}`;
  }

  function openLightbox(index) {
    activeIndex = index;
    returnFocusTo = document.activeElement;
    showLightboxImage();
    lightbox.hidden = false;
    document.body.classList.add("has-lightbox");
    lightbox.querySelector(".lightbox__close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("has-lightbox");
    if (returnFocusTo) returnFocusTo.focus();
  }

  function moveLightbox(direction) {
    if (visibleItems.length < 2) return;
    activeIndex = (activeIndex + direction + visibleItems.length) % visibleItems.length;
    showLightboxImage();
  }

  function renderMenu(category) {
    visibleItems = category === "Semua" ? menu.slice() : menu.filter((item) => item.category === category);
    grid.replaceChildren();
    visibleItems.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "menu-card";
      const openButton = document.createElement("button");
      openButton.type = "button";
      openButton.className = "menu-card__open";
      openButton.setAttribute("aria-label", `Perbesar gambar: ${item.title}`);
      openButton.addEventListener("click", () => openLightbox(index));
      const frame = document.createElement("span");
      frame.className = "menu-card__frame photo-placeholder";
      frame.setAttribute("role", "img");
      frame.setAttribute("aria-label", `Placeholder foto ${item.title}`);
      frame.textContent = `FOTO MENU — ${item.title.toUpperCase()}`;
      if (item.image) {
        const fallbackText = frame.textContent;
        const image = document.createElement("img");
        image.alt = item.title;
        image.loading = "lazy";
        image.addEventListener("load", () => {
          frame.classList.remove("photo-placeholder");
          frame.setAttribute("aria-label", item.title);
        });
        image.addEventListener("error", () => {
          frame.replaceChildren(document.createTextNode(fallbackText));
        });
        frame.replaceChildren(image);
        image.src = `${root}/${item.image.replace(/^\/+/, "")}`;
      }
      openButton.append(frame);
      card.append(openButton);
      const details = document.createElement("div");
      details.className = "menu-card__details";
      const title = document.createElement("h2");
      title.textContent = item.title;
      const categoryLabel = document.createElement("span");
      categoryLabel.textContent = item.category;
      categoryLabel.className = "menu-card__category";
      const caption = document.createElement("p");
      caption.textContent = item.caption;
      details.append(title, categoryLabel, caption);
      card.append(details);
      grid.append(card);
    });
  }

  filterGroup.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    filterGroup.querySelectorAll("button").forEach((filter) => {
      filter.setAttribute("aria-pressed", String(filter === button));
    });
    renderMenu(button.dataset.category);
  });

  lightbox.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox__arrow--prev").addEventListener("click", () => moveLightbox(-1));
  lightbox.querySelector(".lightbox__arrow--next").addEventListener("click", () => moveLightbox(1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener("touchend", (event) => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) moveLightbox(delta < 0 ? 1 : -1);
  }, { passive: true });
  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") moveLightbox(1);
    if (event.key === "ArrowLeft") moveLightbox(-1);
  });

  renderMenu("Semua");
})();
