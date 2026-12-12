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
        const fallbackText = photo.textContent;
        const image = document.createElement("img");
        image.alt = item.title;
        image.loading = "lazy";
        image.addEventListener("load", () => {
          photo.classList.remove("photo-placeholder", "photo-placeholder--dark");
          photo.setAttribute("aria-label", item.title);
        });
        image.addEventListener("error", () => {
          photo.replaceChildren(document.createTextNode(fallbackText));
        });
        photo.replaceChildren(image);
        image.src = `${root}/${item.image.replace(/^\/+/, "")}`;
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
    let hasEmbeds = false;
    const cards = window.SHAGI_REELS.slice(0, 3).map((reel, index) => {
      const card = document.createElement("article");
      card.className = "home-reel-card";
      const match = reel.url.match(/^https:\/\/www\.instagram\.com\/(reel|p)\/([A-Za-z0-9_-]+)\/?/);
      if (match) {
        const embedHolder = document.createElement("div");
        embedHolder.className = "home-reel-card__embed";
        const quote = document.createElement("blockquote");
        quote.className = "instagram-media";
        quote.dataset.instgrmPermalink = `https://www.instagram.com/${match[1]}/${match[2]}/`;
        quote.dataset.instgrmVersion = "14";
        embedHolder.append(quote);
        card.append(embedHolder);
        hasEmbeds = true;
      }

      const fallback = document.createElement("a");
      fallback.className = `reel-teaser photo-placeholder${index % 2 ? " photo-placeholder--dark" : ""}`;
      fallback.href = match ? reel.url : "pages/reels.html";
      fallback.setAttribute("aria-label", `Lihat Reels: ${reel.caption}`);
      fallback.textContent = reel.caption.toUpperCase();
      if (reel.thumbnail) {
        const fallbackText = fallback.textContent;
        const image = document.createElement("img");
        image.alt = `Thumbnail Reels: ${reel.caption}`;
        image.loading = "lazy";
        image.addEventListener("load", () => {
          fallback.classList.remove("photo-placeholder", "photo-placeholder--dark");
          fallback.setAttribute("aria-label", `Thumbnail Reels: ${reel.caption}`);
        });
        image.addEventListener("error", () => {
          fallback.replaceChildren(document.createTextNode(fallbackText));
        });
        fallback.replaceChildren(image);
        image.src = `${root}/${reel.thumbnail.replace(/^\/+/, "")}`;
      }
      card.append(fallback);

      if (match) {
        const observer = new MutationObserver(() => {
          const embed = card.querySelector(".instagram-media");
          if (embed && embed.classList.contains("instagram-media-rendered")) {
            fallback.hidden = true;
            observer.disconnect();
          }
        });
        observer.observe(card, { childList: true, subtree: true, attributes: true });
        window.setTimeout(() => observer.disconnect(), 10000);
      }
      return card;
    });
    homeReels.replaceChildren(...cards);

    if (hasEmbeds) {
      const embedScript = document.querySelector("script[data-instagram-embed]");
      if (window.instgrm && window.instgrm.Embeds) {
        window.instgrm.Embeds.process();
      } else if (!embedScript) {
        const script = document.createElement("script");
        script.src = "https://www.instagram.com/embed.js";
        script.async = true;
        script.dataset.instagramEmbed = "true";
        script.onload = () => {
          if (window.instgrm && window.instgrm.Embeds) window.instgrm.Embeds.process();
        };
        document.body.append(script);
      }
    }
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
