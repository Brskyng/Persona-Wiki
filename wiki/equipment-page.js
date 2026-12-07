(() => {
  const grid = document.getElementById("eq-profiles");
  const status = document.getElementById("eq-status");

  if (!grid || !status) {
    throw new Error("Les éléments de la page Équipement sont introuvables.");
  }

  const dataUrl = new URL("equipment-data.json", document.currentScript.src);

  function renderProfile(member) {
    const card = document.createElement("article");
    card.className = "eq-profile";

    const text = document.createElement("div");
    const alias = document.createElement("p");
    alias.className = "eq-profile-alias";
    alias.textContent = member.alias;
    const name = document.createElement("h2");
    name.textContent = member.name;
    const bio = document.createElement("p");
    bio.className = "eq-profile-bio";
    bio.textContent = member.bio;
    text.append(alias, name, bio);

    const facts = document.createElement("dl");
    for (const [label, value] of [
      ["Persona", member.persona],
      ["Weapon", member.weapon],
      ["EN voice", member.voices && member.voices.en],
      ["JP voice", member.voices && member.voices.jp],
    ]) {
      const term = document.createElement("dt");
      term.textContent = label;
      const detail = document.createElement("dd");
      detail.textContent = value || "—";
      facts.append(term, detail);
    }

    card.append(text, facts);
    return card;
  }

  async function load() {
    try {
      const response = await fetch(dataUrl);
      if (!response.ok) throw new Error(`Chargement impossible de ${dataUrl.pathname} (${response.status}).`);
      const data = await response.json();
      if (!Array.isArray(data.characters) || data.characters.length === 0) {
        throw new Error("Les données des personnages ont un format invalide.");
      }
      grid.replaceChildren(...data.characters.map(renderProfile));
      status.textContent = `${data.characters.length} playable characters`;
    } catch (error) {
      status.textContent = "Characters could not be loaded. Please try again later.";
      console.error("Impossible de charger les fiches personnages.", error);
    }
  }

  load();
})();
