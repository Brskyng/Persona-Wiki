(() => {
  const memberChips = document.getElementById("member-chips");
  const slotChips = document.getElementById("slot-chips");
  const profile = document.getElementById("eq-profile");
  const searchInput = document.getElementById("eq-search");
  const resetButton = document.getElementById("reset-filters");
  const tableHead = document.getElementById("eq-head");
  const tableBody = document.getElementById("eq-rows");
  const status = document.getElementById("eq-status");

  if (
    !memberChips ||
    !slotChips ||
    !profile ||
    !(searchInput instanceof HTMLInputElement) ||
    !(resetButton instanceof HTMLButtonElement) ||
    !(tableHead instanceof HTMLTableRowElement) ||
    !(tableBody instanceof HTMLTableSectionElement) ||
    !status
  ) {
    throw new Error("Les éléments de la page Équipement sont introuvables.");
  }

  const charactersUrl = new URL("equipment-data.json", document.currentScript.src);
  const itemsUrl = new URL("items-data.json", document.currentScript.src);
  const longColumns = /^(info|effect|location)/i;
  const GENDERED = new Set(["Males", "Females"]);

  // Which rows of each gear table a character can use.
  const SLOTS = [
    {
      label: "Weapons",
      table: (member) => `Weapons · ${member.id}`,
      fits: () => true,
    },
    {
      label: "Armor",
      table: () => "Armor",
      fits: (member, owner) => fitsBody(member, owner),
    },
    {
      label: "Footwear",
      table: () => "Footwear",
      fits: (member, owner) => fitsBody(member, owner),
    },
    {
      label: "Accessories",
      table: () => "Accessories",
      fits: () => true,
    },
    {
      label: "Outfits",
      table: () => "Outfits",
      fits: (member, owner) => owner === member.id || (GENDERED.has(member.gender) && owner === member.gender),
    },
  ];

  // Aigis and Koromaru only wear their own gear; the others also share unisex pieces.
  function fitsBody(member, owner) {
    if (owner === member.id) return true;
    if (!GENDERED.has(member.gender)) return false;
    return owner === member.gender || owner === "Unisex";
  }

  let members = [];
  let gearTables = new Map();
  let memberIndex = 0;
  let slotIndex = 0;
  let sortColumn = 0;
  let sortDirection = 1;

  function parseNumber(value) {
    const text = String(value).replace(/,/g, "").trim();
    return /^-?\d+(\.\d+)?$/.test(text) ? Number(text) : null;
  }

  function createChip(label, count, selected, onClick) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "item-chip";
    chip.classList.toggle("is-selected", selected);
    chip.setAttribute("aria-pressed", String(selected));
    chip.textContent = label;
    if (count !== null) {
      const countTag = document.createElement("span");
      countTag.className = "item-chip-count";
      countTag.textContent = String(count);
      chip.append(countTag);
    }
    chip.addEventListener("click", onClick);
    return chip;
  }

  function gearFor(member, slot) {
    const table = gearTables.get(slot.table(member));
    if (!table) return { columns: [], rows: [] };
    const ownerIndex = table.columns.indexOf("For");
    const rows = table.rows.filter((row) => ownerIndex < 0 || slot.fits(member, row[ownerIndex]));
    return { columns: table.columns, rows };
  }

  function resetSort() {
    sortColumn = 0;
    sortDirection = 1;
  }

  function renderChips() {
    memberChips.replaceChildren(
      ...members.map((member, index) =>
        createChip(member.name, null, index === memberIndex, () => {
          memberIndex = index;
          resetSort();
          renderAll();
        }),
      ),
    );

    const member = members[memberIndex];
    slotChips.replaceChildren(
      ...SLOTS.map((slot, index) =>
        createChip(slot.label, gearFor(member, slot).rows.length, index === slotIndex, () => {
          slotIndex = index;
          resetSort();
          renderAll();
        }),
      ),
    );
  }

  function renderProfile() {
    const member = members[memberIndex];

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
      ["EN voice", member.voices.en],
      ["JP voice", member.voices.jp],
    ]) {
      const term = document.createElement("dt");
      term.textContent = label;
      const detail = document.createElement("dd");
      detail.textContent = value || "—";
      facts.append(term, detail);
    }

    profile.replaceChildren(text, facts);
  }

  function renderHead(columns) {
    tableHead.replaceChildren(
      ...columns.map((column, index) => {
        const header = document.createElement("th");
        header.scope = "col";
        header.setAttribute(
          "aria-sort",
          index === sortColumn ? (sortDirection === 1 ? "ascending" : "descending") : "none",
        );
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = column;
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
    const a = String(left[sortColumn] || "");
    const b = String(right[sortColumn] || "");
    if (!a && !b) return 0;
    if (!a) return 1; // empty cells always last
    if (!b) return -1;
    const numberA = parseNumber(a);
    const numberB = parseNumber(b);
    if (numberA !== null && numberB !== null) return (numberA - numberB) * sortDirection;
    return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }) * sortDirection;
  }

  function displayText(value, member) {
    return String(value || "").replace(/<First Name>/g, member.id === "Protagonist" ? "you" : "the protagonist");
  }

  function renderRows() {
    const member = members[memberIndex];
    const slot = SLOTS[slotIndex];
    const { columns, rows } = gearFor(member, slot);
    const locationIndex = columns.indexOf("Location");
    const query = searchInput.value.trim().toLocaleLowerCase();
    const filtered = rows
      .filter((row) => !query || row.some((value) => String(value).toLocaleLowerCase().includes(query)))
      .sort(compare);

    renderHead(columns);

    const fragment = document.createDocumentFragment();
    if (filtered.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.className = "empty-results";
      cell.colSpan = Math.max(columns.length, 1);
      cell.textContent = "No equipment matches this search.";
      row.append(cell);
      fragment.append(row);
    } else {
      for (const values of filtered) {
        const row = document.createElement("tr");
        values.forEach((value, index) => {
          const cell = document.createElement("td");
          cell.textContent = displayText(value, member) || "—";
          if (longColumns.test(columns[index])) cell.classList.add("is-long");
          if (parseNumber(value) !== null) cell.classList.add("is-number");
          if (index === 0 && locationIndex >= 0 && /default$/i.test(values[locationIndex])) {
            const tag = document.createElement("span");
            tag.className = "eq-tag";
            tag.textContent = "Starting gear";
            cell.append(document.createElement("br"), tag);
          }
          row.append(cell);
        });
        fragment.append(row);
      }
    }

    tableBody.replaceChildren(fragment);
    status.textContent = `${filtered.length} of ${rows.length} ${slot.label.toLocaleLowerCase()} for ${member.name}`;
  }

  function renderAll() {
    renderChips();
    renderProfile();
    renderRows();
  }

  async function loadJson(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Chargement impossible de ${url.pathname} (${response.status}).`);
    return response.json();
  }

  async function load() {
    try {
      const [characterData, itemData] = await Promise.all([loadJson(charactersUrl), loadJson(itemsUrl)]);
      const equipment = Array.isArray(itemData.categories)
        ? itemData.categories.find((category) => category.name === "Equipment")
        : null;
      if (!Array.isArray(characterData.characters) || characterData.characters.length === 0 || !equipment) {
        throw new Error("Les données d'équipement ont un format invalide.");
      }
      members = characterData.characters;
      gearTables = new Map(equipment.tables.map((table) => [table.name, table]));
      renderAll();
    } catch (error) {
      status.textContent = "Equipment could not be loaded. Please try again later.";
      console.error("Impossible de charger l'équipement.", error);
    }
  }

  searchInput.addEventListener("input", () => {
    if (members.length) renderRows();
  });

  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    slotIndex = 0;
    resetSort();
    if (members.length) renderAll();
  });

  load();
})();
