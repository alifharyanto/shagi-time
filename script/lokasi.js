(() => {
  const root = document.body.dataset.root || "..";
  const branches = window.SHAGI_DATA && window.SHAGI_DATA.branches;
  const tabs = document.querySelector("[data-branch-tabs]");
  const panels = document.querySelector("[data-branch-panels]");
  if (!tabs || !panels || !Array.isArray(branches) || branches.length === 0) return;

  function makePanel(branch, index) {
    const panel = document.createElement("section");
    panel.className = "branch-panel";
    panel.id = `branch-panel-${branch.id}`;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", `branch-tab-${branch.id}`);
    panel.hidden = index !== 0;

    const photo = document.createElement("div");
    photo.className = "branch-panel__photo photo-placeholder";
    photo.setAttribute("role", "img");
    photo.setAttribute("aria-label", `Placeholder foto suasana ${branch.name}`);
    photo.textContent = `FOTO SUASANA — ${branch.name.toUpperCase()}`;
    const image = document.createElement("img");
    if (branch.photo) {
      const fallbackText = photo.textContent;
      image.alt = `Suasana cabang Shagi.time ${branch.name}`;
      image.loading = "lazy";
      image.addEventListener("load", () => {
        photo.classList.remove("photo-placeholder");
        photo.setAttribute("aria-label", image.alt);
      });
      image.addEventListener("error", () => {
        photo.replaceChildren(document.createTextNode(fallbackText));
      });
      photo.replaceChildren(image);
      image.src = `${root}/${branch.photo.replace(/^\/+/, "")}`;
    }
    panel.append(photo);

    const content = document.createElement("div");
    content.className = "branch-panel__content";
    const label = document.createElement("p");
    label.className = "eyebrow";
    label.textContent = branch.label;
    const title = document.createElement("h2");
    title.textContent = branch.name;
    const description = document.createElement("p");
    description.textContent = branch.description;
    const addressTitle = document.createElement("h3");
    addressTitle.textContent = "Alamat";
    const address = document.createElement("p");
    address.textContent = branch.address;
    const hoursTitle = document.createElement("h3");
    hoursTitle.textContent = "Jam buka";
    const hours = document.createElement("p");
    hours.textContent = branch.hours;
    content.append(label, title, description, addressTitle, address, hoursTitle, hours);
    if (branch.id === "cipayung") {
      const promo = document.createElement("p");
      promo.className = "branch-panel__promo";
      promo.textContent = "Promo grand opening diskon 10% — periode perlu konfirmasi.";
      content.append(promo);
    }

    const actions = document.createElement("div");
    actions.className = "branch-panel__actions";
    const mapLink = document.createElement("a");
    mapLink.className = "button button--tomato";
    mapLink.href = branch.maps;
    mapLink.target = "_blank";
    mapLink.rel = "noopener";
    mapLink.textContent = "Buka di Google Maps ↗";
    const waLink = document.createElement("a");
    waLink.className = "button button--light";
    waLink.href = `https://wa.me/${window.SHAGI_DATA.whatsapp}?text=${encodeURIComponent(`Halo Shagi.time, aku mau tanya lokasi ${branch.name}.`)}`;
    waLink.target = "_blank";
    waLink.rel = "noopener";
    waLink.textContent = "Tanya via WhatsApp";
    actions.append(mapLink, waLink);
    content.append(actions);
    panel.append(content);
    return panel;
  }

  tabs.replaceChildren(...branches.map((branch, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.id = `branch-tab-${branch.id}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(index === 0));
    button.setAttribute("aria-controls", `branch-panel-${branch.id}`);
    button.tabIndex = index === 0 ? 0 : -1;
    button.textContent = branch.name;
    button.addEventListener("click", () => selectBranch(index));
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const next = (index + direction + branches.length) % branches.length;
      selectBranch(next);
      tabs.children[next].focus();
    });
    return button;
  }));
  panels.replaceChildren(...branches.map(makePanel));

  function selectBranch(activeIndex) {
    Array.from(tabs.children).forEach((tab, index) => {
      tab.setAttribute("aria-selected", String(index === activeIndex));
      tab.tabIndex = index === activeIndex ? 0 : -1;
      panels.children[index].hidden = index !== activeIndex;
    });
  }
})();
