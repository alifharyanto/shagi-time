(() => {
  const root = document.body.dataset.root || "..";
  const reels = Array.isArray(window.SHAGI_REELS) ? window.SHAGI_REELS : [];
  const grid = document.querySelector("[data-reels-grid]");
  if (!grid) return;
  grid.replaceChildren();

  let embedScriptRequested = false;
  reels.forEach((reel, index) => {
    const card = document.createElement("article");
    card.className = "reel-card";
    card.dataset.reelId = reel.id;

    const validEmbedUrl = !reel.url.includes("REPLACE_WITH_REEL")
      && /^https:\/\/www\.instagram\.com\/(reel|p)\/[A-Za-z0-9_-]+\/?/.test(reel.url);
    if (validEmbedUrl) {
      const embedHolder = document.createElement("div");
      embedHolder.className = "reel-card__embed";
      const quote = document.createElement("blockquote");
      quote.className = "instagram-media";
      quote.dataset.instgrmPermalink = reel.url;
      quote.dataset.instgrmVersion = "14";
      const link = document.createElement("a");
      link.href = reel.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Lihat postingan Instagram";
      quote.append(link);
      embedHolder.append(quote);
      card.append(embedHolder);
      embedScriptRequested = true;
    }

    const fallback = document.createElement("div");
    fallback.className = "reel-card__fallback";
    const thumbnail = document.createElement("div");
    thumbnail.className = `reel-card__thumbnail photo-placeholder${index % 2 ? " photo-placeholder--dark" : ""}`;
    thumbnail.setAttribute("role", "img");
    thumbnail.setAttribute("aria-label", `Placeholder thumbnail Reel ${reel.caption}`);
    thumbnail.textContent = `REEL 0${index + 1}`;
    if (reel.thumbnail) {
      const fallbackText = thumbnail.textContent;
      const image = document.createElement("img");
      image.alt = `Thumbnail Instagram Reel: ${reel.caption}`;
      image.loading = "lazy";
      image.addEventListener("load", () => {
        thumbnail.classList.remove("photo-placeholder", "photo-placeholder--dark");
        thumbnail.setAttribute("aria-label", image.alt);
      });
      image.addEventListener("error", () => {
        thumbnail.replaceChildren(document.createTextNode(fallbackText));
      });
      thumbnail.replaceChildren(image);
      image.src = `${root}/${reel.thumbnail.replace(/^\/+/, "")}`;
    }
    const caption = document.createElement("h2");
    caption.textContent = reel.caption;
    const watch = document.createElement("a");
    watch.className = "text-link";
    watch.href = validEmbedUrl ? reel.url : (window.SHAGI_DATA && window.SHAGI_DATA.instagram) || "https://instagram.com/shagi.time";
    watch.target = "_blank";
    watch.rel = "noopener";
    watch.textContent = "Tonton di Instagram ↗";
    fallback.append(thumbnail, caption, watch);
    card.append(fallback);
    grid.append(card);

    if (validEmbedUrl) {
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
  });

  if (embedScriptRequested && !document.querySelector('script[data-instagram-embed]')) {
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.dataset.instagramEmbed = "true";
    script.onload = () => {
      if (window.instgrm && window.instgrm.Embeds) window.instgrm.Embeds.process();
    };
    document.body.append(script);
  }
})();
