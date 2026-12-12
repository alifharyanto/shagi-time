(() => {
  const root = document.body.dataset.root || ".";
  const siteData = window.SHAGI_DATA || {};

  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    const message = link.dataset.message || "Halo Shagi.time!";
    if (siteData.whatsapp) {
      link.href = `https://wa.me/${siteData.whatsapp}?text=${encodeURIComponent(message)}`;
      link.target = "_blank";
      link.rel = "noopener";
    }
  });
  document.querySelectorAll("[data-whatsapp-number]").forEach((element) => {
    element.textContent = `${siteData.whatsappDisplay || siteData.whatsapp || "WhatsApp"} ↗`;
  });

  document.querySelectorAll("[data-social]").forEach((link) => {
    const type = link.dataset.social;
    const href = type === "instagram" ? siteData.instagram
      : type === "website" ? siteData.website
        : type === "whatsapp" && siteData.whatsapp ? `https://wa.me/${siteData.whatsapp}` : "";
    if (href) {
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener";
    }
  });

  document.querySelectorAll("[data-wa-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const message = form.elements.message.value.trim();
      if (!name || !message || !siteData.whatsapp) return;
      const text = `Halo Shagi.time, aku ${name}. ${message}`;
      window.location.assign(`https://wa.me/${siteData.whatsapp}?text=${encodeURIComponent(text)}`);
    });
  });

  const menuToggle = document.querySelector(".nav__toggle");
  const navLinks = document.querySelector(".nav__links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Buka menu" : "Tutup menu");
      navLinks.classList.toggle("is-open", !isOpen);
    });
  }

  const revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const featuredMenu = document.querySelector("[data-featured-menu]");
  if (featuredMenu && Array.isArray(window.SHAGI_MENU)) {
    const featured = window.SHAGI_MENU.slice(0, 4);
    featuredMenu.replaceChildren(...featured.map((item, index) => {
      const card = document.createElement("article");
      card.className = `dish-card${index === 1 ? " dish-card--tilt" : ""}`;
      const photo = document.createElement("div");
      photo.className = `dish-card__photo photo-placeholder${index === 2 ? " photo-placeholder--dark" : ""}`;
      photo.setAttribute("role", "img");
      photo.setAttribute("aria-label", `Placeholder foto ${item.title}; ganti dengan foto asli`);
      photo.textContent = `FOTO ${item.title.toUpperCase()}`;
      if (item.image) {
        const image = document.createElement("img");
        image.src = `${root}/${item.image}`;
        image.alt = item.title;
        image.loading = "lazy";
        image.addEventListener("load", () => {
          photo.replaceChildren(image);
          photo.classList.remove("photo-placeholder", "photo-placeholder--dark");
        });
      }
      card.append(photo);
      const category = document.createElement("p");
      category.className = "eyebrow";
      category.textContent = item.category;
      card.append(category);
      const title = document.createElement("h3");
      title.textContent = item.title;
      card.append(title);
      return card;
    }));
  }

  const homeReels = document.querySelector("[data-home-reels]");
  if (homeReels && Array.isArray(window.SHAGI_REELS)) {
    homeReels.replaceChildren(...window.SHAGI_REELS.slice(0, 3).map((reel, index) => {
      const link = document.createElement("a");
      link.className = `reel-teaser photo-placeholder${index % 2 ? " photo-placeholder--dark" : ""}`;
      link.href = "pages/reels.html";
      link.setAttribute("aria-label", `Lihat Reels: ${reel.caption}`);
      link.textContent = reel.caption.toUpperCase();
      if (reel.thumbnail) {
        const image = document.createElement("img");
        image.src = `${root}/${reel.thumbnail}`;
        image.alt = `Thumbnail Reels: ${reel.caption}`;
        image.loading = "lazy";
        image.addEventListener("load", () => {
          link.replaceChildren(image);
          link.classList.remove("photo-placeholder", "photo-placeholder--dark");
        });
      }
      return link;
    }));
  }

  document.querySelectorAll("[data-home-branches] .branch-teaser").forEach((branch, index) => {
    const data = siteData.branches && siteData.branches[index];
    if (!data) return;
    const title = branch.querySelector("h3");
    const address = branch.querySelector("p");
    const map = branch.querySelector(".branch-teaser__map");
    if (title) title.textContent = data.name;
    if (address) address.textContent = data.address;
    if (map && data.maps) map.href = data.maps;
  });

  const contactBranches = document.querySelector("[data-contact-branches]");
  if (contactBranches && Array.isArray(siteData.branches)) {
    contactBranches.replaceChildren(...siteData.branches.map((branch) => {
      const card = document.createElement("article");
      card.className = "contact-branch";
      const title = document.createElement("h3");
      title.textContent = branch.name;
      const address = document.createElement("p");
      address.textContent = branch.address;
      const hours = document.createElement("p");
      hours.textContent = branch.hours;
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = branch.maps;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Buka di Maps ↗";
      card.append(title, address, hours, link);
      return card;
    }));
  }
})();
