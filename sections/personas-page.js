(() => {
  const scriptUrl = document.currentScript.src;
  const searchInput = document.getElementById("persona-search");
  const arcanaFilters = document.getElementById("arcana-filters");
  const skillElementFilters = document.getElementById("skill-element-filters");
  const maxLevelInput = document.getElementById("max-level");
  const maxLevelValue = document.getElementById("max-level-value");
  const sortSelect = document.getElementById("persona-sort");
  const sortDirectionButton = document.getElementById("sort-direction");
  const resetButton = document.getElementById("persona-reset");
  const status = document.getElementById("personas-status");
  const grid = document.getElementById("persona-grid");
  const tableWrap = document.getElementById("persona-table-wrap");
  const tableBody = document.getElementById("persona-table-body");
  const viewButtons = Array.from(document.querySelectorAll("[data-view]"));

  if (
    !(searchInput instanceof HTMLInputElement) ||
    !arcanaFilters ||
    !skillElementFilters ||
    !(maxLevelInput instanceof HTMLInputElement) ||
    !maxLevelValue ||
    !(sortSelect instanceof HTMLSelectElement) ||
    !(sortDirectionButton instanceof HTMLButtonElement) ||
    !(resetButton instanceof HTMLButtonElement) ||
    !status ||
    !grid ||
    !tableWrap ||
    !(tableBody instanceof HTMLTableSectionElement)
  ) {
    throw new Error("Les éléments du catalogue Persona sont introuvables.");
  }

  const elementNames = {
    sla: "Slash",
    str: "Strike",
    pie: "Pierce",
    fir: "Fire",
    ice: "Ice",
    ele: "Electric",
    win: "Wind",
    lig: "Light",
    dar: "Dark",
    alm: "Almighty",
    ail: "Ailment",
    rec: "Recovery",
    sup: "Support",
    spe: "Special",
    pas: "Passive",
  };
  const elementColors = {
    sla: "#9bbcff",
    str: "#ffc09b",
    pie: "#ff987b",
    fir: "#ff776e",
    ice: "#79dcff",
    ele: "#ffe66d",
    win: "#8cf0bd",
    lig: "#fff2a1",
    dar: "#d1a0ff",
    alm: "#ffb8ed",
  };
  const skillElementOrder = ["sla", "str", "pie", "fir", "ice", "ele", "win", "lig", "dar", "alm"];
  const personaRoot = new URL(".", scriptUrl);
  let personas = [];
  let selectedArcana = "";
  let selectedSkillElement = "";
  let sortDirection = 1;
  let viewMode = "grid";

  function makeChip(label, value, selected, className = "") {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `persona-chip ${className}${selected ? " is-selected" : ""}`;
    button.dataset.value = value;
    button.setAttribute("aria-pressed", String(selected));
    button.textContent = label;
    if (value && elementColors[value]) {
      button.style.setProperty("--element-color", elementColors[value]);
    }
    return button;
  }

  function renderChips(container, values, activeValue, onSelect, includeAny, isSkillElement) {
    const fragment = document.createDocumentFragment();
    if (includeAny) {
      fragment.append(
        makeChip(
          isSkillElement ? "Any" : "All",
          "",
          activeValue === "",
          isSkillElement ? "skill-element-chip" : "",
        ),
      );
    }

    for (const value of values) {
      const label = isSkillElement ? elementNames[value] || value : value;
      fragment.append(
        makeChip(
          label,
          value,
          activeValue === value,
          isSkillElement ? "skill-element-chip" : "",
        ),
      );
    }

    container.replaceChildren(fragment);
    container.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const chip = event.target.closest(".persona-chip");
      if (!chip || !container.contains(chip)) return;
      onSelect(chip.dataset.value || "");
    });
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function connectLearnedSkills(skills) {
    const personasByNameLength = [...personas].sort((a, b) => b.name.length - a.name.length);
    for (const persona of personas) persona.skillElements = new Set();

    for (const skill of skills) {
      if (!elementNames[skill.element]) continue;
      let remaining = skill.learnedBy || "";

      for (const persona of personasByNameLength) {
        const pattern = new RegExp(
          `(^|[^a-z0-9])${escapeRegExp(persona.name)}(?:\\s*\\([^)]*\\))?(?=$|[^a-z0-9])`,
          "i",
        );
        const match = remaining.match(pattern);
        if (!match) continue;

        persona.skillElements.add(skill.element);
        remaining = remaining.replace(pattern, " ");
      }
    }
  }

  function matchesFilters(persona, query, maxLevel) {
    if (selectedArcana && persona.arcana !== selectedArcana) return false;
    if (selectedSkillElement && !persona.skillElements.has(selectedSkillElement)) return false;
    if (persona.level > maxLevel) return false;
    if (!query) return true;
    return `${persona.name} ${persona.arcana}`.toLocaleLowerCase().includes(query);
  }

  function getSortedPersonas() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const maxLevel = Number(maxLevelInput.value);
    const filtered = personas.filter((persona) => matchesFilters(persona, query, maxLevel));
    const sortKey = sortSelect.value;

    filtered.sort((a, b) => {
      if (sortKey === "level") return (a.level - b.level) * sortDirection;
      return String(a[sortKey]).localeCompare(String(b[sortKey])) * sortDirection;
    });

    return filtered;
  }

  function addPortrait(container, persona, compact = false) {
    container.className = `persona-portrait${compact ? " persona-portrait-compact" : ""}`;

    if (!persona.portrait) {
      const fallback = document.createElement("span");
      fallback.className = "persona-portrait-fallback";
      fallback.textContent = persona.name.slice(0, 1);
      fallback.setAttribute("aria-hidden", "true");
      container.append(fallback);
      return;
    }

    const image = document.createElement("img");
    image.src = new URL(persona.portrait, personaRoot).href;
    image.alt = persona.name;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener(
      "error",
      () => {
        const fallback = document.createElement("span");
        fallback.className = "persona-portrait-fallback";
        fallback.textContent = persona.name.slice(0, 1);
        fallback.setAttribute("aria-hidden", "true");
        container.replaceChildren(fallback);
      },
      { once: true },
    );
    container.append(image);
  }

  function makeExternalLink(persona, className = "") {
    const link = document.createElement("a");
    link.className = className;
    link.href = `https://www.ibunroku.com/p3r/personas/${encodeURIComponent(persona.slug)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function renderGrid(results) {
    const fragment = document.createDocumentFragment();
    if (results.length === 0) {
      const empty = document.createElement("p");
      empty.className = "persona-empty";
      empty.textContent = "No Personas match these filters.";
      fragment.append(empty);
      grid.replaceChildren(fragment);
      return;
    }

    for (const persona of results) {
      const card = makeExternalLink(persona, "persona-card");
      const portrait = document.createElement("span");
      addPortrait(portrait, persona);
      card.append(portrait);

      const copy = document.createElement("span");
      copy.className = "persona-card-copy";
      const name = document.createElement("span");
      name.className = "persona-name";
      name.textContent = persona.name;
      const arcana = document.createElement("span");
      arcana.className = "persona-arcana";
      arcana.textContent = persona.arcana;
      copy.append(name, arcana);

      const level = document.createElement("span");
      level.className = "persona-level";
      level.textContent = `Lv ${persona.level}`;
      card.append(copy, level);
      fragment.append(card);
    }

    grid.replaceChildren(fragment);
  }

  function renderTable(results) {
    const fragment = document.createDocumentFragment();
    if (results.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.className = "persona-empty";
      cell.colSpan = 4;
      cell.textContent = "No Personas match these filters.";
      row.append(cell);
      fragment.append(row);
      tableBody.replaceChildren(fragment);
      return;
    }

    for (const persona of results) {
      const row = document.createElement("tr");
      const personaCell = document.createElement("td");
      const link = makeExternalLink(persona, "persona-table-persona");
      const portrait = document.createElement("span");
      addPortrait(portrait, persona, true);
      const name = document.createElement("span");
      name.textContent = persona.name;
      link.append(portrait, name);
      personaCell.append(link);

      const arcanaCell = document.createElement("td");
      arcanaCell.textContent = persona.arcana;
      const levelCell = document.createElement("td");
      levelCell.textContent = String(persona.level);
      const elementsCell = document.createElement("td");
      const tags = document.createElement("div");
      tags.className = "persona-skill-tags";
      for (const element of skillElementOrder) {
        if (!persona.skillElements.has(element)) continue;
        const tag = document.createElement("span");
        tag.className = "persona-skill-tag";
        tag.textContent = elementNames[element];
        tags.append(tag);
      }
      elementsCell.append(tags);
      row.append(personaCell, arcanaCell, levelCell, elementsCell);
      fragment.append(row);
    }

    tableBody.replaceChildren(fragment);
  }

  function render() {
    const results = getSortedPersonas();
    maxLevelValue.textContent = maxLevelInput.value;
    status.textContent = `${results.length} of ${personas.length} Personas`;
    grid.hidden = viewMode !== "grid";
    tableWrap.hidden = viewMode !== "table";
    if (viewMode === "grid") renderGrid(results);
    else renderTable(results);
  }

  async function loadPersonas() {
    const root = new URL(".", scriptUrl);
    try {
      const [personasResponse, skillsResponse] = await Promise.all([
        fetch(new URL("personas-data.json", root)),
        fetch(new URL("skills-data.json", root)),
      ]);
      if (!personasResponse.ok || !skillsResponse.ok) {
        throw new Error("Les fichiers de données Persona ou compétences sont indisponibles.");
      }

      const [personaData, skillData] = await Promise.all([
        personasResponse.json(),
        skillsResponse.json(),
      ]);
      if (!Array.isArray(personaData.personas) || !Array.isArray(skillData.skills)) {
        throw new Error("Le format des données Persona ou compétences est invalide.");
      }

      personas = personaData.personas;
      connectLearnedSkills(skillData.skills);
      const arcana = [...new Set(personas.map((persona) => persona.arcana))].sort((a, b) =>
        a.localeCompare(b),
      );
      renderChips(arcanaFilters, arcana, selectedArcana, (value) => {
        selectedArcana = value;
        updateArcanaChips();
        render();
      }, true, false);
      renderChips(
        skillElementFilters,
        skillElementOrder.filter((element) =>
          personas.some((persona) => persona.skillElements.has(element)),
        ),
        selectedSkillElement,
        (value) => {
          selectedSkillElement = value;
          updateSkillChips();
          render();
        },
        true,
        true,
      );
      render();
    } catch (error) {
      status.textContent = "Personas could not be loaded. Please try again later.";
      console.error("Impossible de charger le catalogue Persona.", error);
    }
  }

  function updateArcanaChips() {
    const current = arcanaFilters.querySelectorAll(".persona-chip");
    for (const chip of current) {
      const selected = (chip.dataset.value || "") === selectedArcana;
      chip.classList.toggle("is-selected", selected);
      chip.setAttribute("aria-pressed", String(selected));
    }
  }

  function updateSkillChips() {
    for (const chip of skillElementFilters.querySelectorAll(".persona-chip")) {
      const selected = (chip.dataset.value || "") === selectedSkillElement;
      chip.classList.toggle("is-selected", selected);
      chip.setAttribute("aria-pressed", String(selected));
    }
  }

  searchInput.addEventListener("input", render);
  maxLevelInput.addEventListener("input", render);
  sortSelect.addEventListener("change", render);
  sortDirectionButton.addEventListener("click", () => {
    sortDirection *= -1;
    sortDirectionButton.textContent = sortDirection === 1 ? "↑" : "↓";
    render();
  });
  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    selectedArcana = "";
    selectedSkillElement = "";
    maxLevelInput.value = "99";
    sortSelect.value = "level";
    sortDirection = 1;
    sortDirectionButton.textContent = "↑";
    updateArcanaChips();
    updateSkillChips();
    render();
  });

  for (const button of viewButtons) {
    button.addEventListener("click", () => {
      viewMode = button.dataset.view;
      for (const candidate of viewButtons) {
        const selected = candidate === button;
        candidate.classList.toggle("is-selected", selected);
        candidate.setAttribute("aria-pressed", String(selected));
      }
      render();
    });
  }

  loadPersonas();
})();
