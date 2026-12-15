(() => {
  const typeChips = document.getElementById("type-chips");
  const searchInput = document.getElementById("sl-search");
  const resetButton = document.getElementById("reset-filters");
  const tableHead = document.getElementById("sl-head");
  const tableBody = document.getElementById("sl-rows");
  const status = document.getElementById("sl-status");
  const tipsList = document.getElementById("sl-tips-list");

  if (
    !typeChips ||
    !(searchInput instanceof HTMLInputElement) ||
    !(resetButton instanceof HTMLButtonElement) ||
    !(tableHead instanceof HTMLTableRowElement) ||
    !(tableBody instanceof HTMLTableSectionElement) ||
    !status ||
    !tipsList
  ) {
    throw new Error("Les éléments de la page Social Links sont introuvables.");
  }

  const dataUrl = new URL("../data/social-links-data.json", document.currentScript.src);
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // The in-game year runs from April to the following March.
  function dateKey(text) {
    const match = /^([A-Z][a-z]{2})\s+(\d{1,2})$/.exec(String(text).trim());
    if (!match) return Number.MAX_SAFE_INTEGER;
    const month = MONTHS.indexOf(match[1]);
    if (month < 0) return Number.MAX_SAFE_INTEGER;
    return ((month - 3 + 12) % 12) * 100 + Number(match[2]);
  }

  const FILTERS = [
    { id: "all", label: "All", test: () => true },
    { id: "automatic", label: "Automatic", test: (link) => link.type === "automatic" },
    { id: "requirement", label: "Unlock condition", test: (link) => link.type === "requirement" },
    { id: "free", label: "Free", test: (link) => link.type === "free" },
    { id: "romance", label: "Romance", test: (link) => link.romance },
  ];

  const TYPE_LABELS = {
    automatic: "Automatic",
    requirement: "Unlock condition",
    free: "Free",
  };

  const COLUMNS = [
    { label: "No.", key: (link) => link.number },
    { label: "Arcana", key: (link) => link.arcana },
    { label: "Social Link", key: (link) => link.person },
    { label: "Start", key: (link) => dateKey(link.start) },
    { label: "Requirement", key: (link) => link.requirement },
    { label: "Availability", key: (link) => link.availability },
    { label: "Location", key: (link) => link.location },
    { label: "Max reward", key: (link) => link.ultimate },
  ];

  let links = [];
  let filterId = "all";
  let sortColumn = 0;
  let sortDirection = 1;

  function currentFilter() {
    return FILTERS.find((filter) => filter.id === filterId) || FILTERS[0];
  }

  function renderChips() {
    typeChips.replaceChildren(
      ...FILTERS.map((filter) => {
        const selected = filter.id === filterId;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "item-chip";
        chip.classList.toggle("is-selected", selected);
        chip.setAttribute("aria-pressed", String(selected));
        chip.textContent = filter.label;
        const countTag = document.createElement("span");
        countTag.className = "item-chip-count";
        countTag.textContent = String(links.filter(filter.test).length);
        chip.append(countTag);
        chip.addEventListener("click", () => {
          filterId = filter.id;
          renderAll();
        });
        return chip;
      }),
    );
  }

  function renderHead() {
    tableHead.replaceChildren(
      ...COLUMNS.map((column, index) => {
        const header = document.createElement("th");
        header.scope = "col";
        header.setAttribute(
          "aria-sort",
          index === sortColumn ? (sortDirection === 1 ? "ascending" : "descending") : "none",
        );
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = column.label;
        button.addEventListener("click", () => {
          if (sortColumn === index) {
            sortDirection *= -1;
          } else {
            sortColumn = index;
            sortDirection = 1;
          }
          renderAll();
        });
        header.append(button);
        return header;
      }),
    );
  }

  function compare(left, right) {
    const key = COLUMNS[sortColumn].key;
    const a = key(left);
    const b = key(right);
    if (typeof a === "number" && typeof b === "number") return (a - b) * sortDirection;
    const textA = String(a || "");
    const textB = String(b || "");
    if (!textA && !textB) return 0;
    if (!textA || textA === "—") return 1; // empty cells always last
    if (!textB || textB === "—") return -1;
    return textA.localeCompare(textB, undefined, { numeric: true, sensitivity: "base" }) * sortDirection;
  }

  function matches(link, query) {
    if (!query) return true;
    return [
      link.numeral,
      link.arcana,
      link.person,
      link.start,
      link.requirement,
      link.availability,
      link.location,
      link.memento,
      link.ultimate,
      link.note,
      link.romance ? "romance" : "",
    ].some((value) => String(value || "").toLocaleLowerCase().includes(query));
  }

  function cell(text, className) {
    const td = document.createElement("td");
    if (className) td.className = className;
    td.textContent = text || "—";
    return td;
  }

  function tag(text, className) {
    const span = document.createElement("span");
    span.className = className ? `sl-tag ${className}` : "sl-tag";
    span.textContent = text;
    return span;
  }

  function buildRow(link) {
    const row = document.createElement("tr");

    row.append(cell(link.numeral));
    row.append(cell(link.arcana, "sl-arcana"));

    const person = cell(link.person, "sl-person");
    person.append(document.createElement("br"));
    person.append(tag(TYPE_LABELS[link.type] || link.type));
    if (link.romance) person.append(tag("Romance", "is-romance"));
    row.append(person);

    row.append(cell(link.start, "sl-start"));

    const requirement = cell(link.requirement, "is-long");
    if (link.note) {
      const note = document.createElement("span");
      note.className = "sl-note";
      note.textContent = link.note;
      requirement.append(note);
    }
    row.append(requirement);

    row.append(cell(link.availability));
    row.append(cell(link.location, "is-long"));

    const reward = document.createElement("td");
    const ultimate = document.createElement("span");
    ultimate.className = "sl-reward-ultimate";
    ultimate.textContent = link.ultimate || "—";
    reward.append(ultimate);
    if (link.memento) {
      const memento = document.createElement("span");
      memento.className = "sl-reward-memento";
      memento.textContent = `Memento: ${link.memento}`;
      reward.append(memento);
    }
    row.append(reward);

    return row;
  }

  function renderRows() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const filter = currentFilter();
    const filtered = links
      .filter((link) => filter.test(link) && matches(link, query))
      .sort(compare);

    const fragment = document.createDocumentFragment();
    if (filtered.length === 0) {
      const row = document.createElement("tr");
      const td = document.createElement("td");
      td.className = "empty-results";
      td.colSpan = COLUMNS.length;
      td.textContent = "No social links match these filters.";
      row.append(td);
      fragment.append(row);
    } else {
      for (const link of filtered) fragment.append(buildRow(link));
    }

    tableBody.replaceChildren(fragment);
    status.textContent = `${filtered.length} of ${links.length} social links`;
  }

  function renderTips(tips) {
    tipsList.replaceChildren(
      ...tips.map((tip) => {
        const item = document.createElement("li");
        item.textContent = tip;
        return item;
      }),
    );
  }

  function renderAll() {
    renderChips();
    renderHead();
    renderRows();
  }

  async function loadLinks() {
    try {
      const response = await fetch(dataUrl);
      if (!response.ok) {
        throw new Error(`Chargement des Social Links impossible (${response.status}).`);
      }
      const data = await response.json();
      if (!Array.isArray(data.links) || data.links.length === 0) {
        throw new Error("Le fichier des Social Links a un format invalide.");
      }
      links = data.links;
      renderTips(Array.isArray(data.tips) ? data.tips : []);
      renderAll();
    } catch (error) {
      status.textContent = "Social links could not be loaded. Please try again later.";
      console.error("Impossible de charger les Social Links.", error);
    }
  }

  searchInput.addEventListener("input", () => {
    if (links.length) renderRows();
  });

  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    filterId = "all";
    sortColumn = 0;
    sortDirection = 1;
    if (links.length) renderAll();
  });

  loadLinks();
})();
