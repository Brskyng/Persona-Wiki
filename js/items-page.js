(() => {
  const categoryChips = document.getElementById("category-chips");
  const tableChips = document.getElementById("table-chips");
  const searchInput = document.getElementById("item-search");
  const resetButton = document.getElementById("reset-filters");
  const tableHead = document.getElementById("items-head");
  const tableBody = document.getElementById("items-rows");
  const status = document.getElementById("items-status");

  if (
    !categoryChips ||
    !tableChips ||
    !(searchInput instanceof HTMLInputElement) ||
    !(resetButton instanceof HTMLButtonElement) ||
    !(tableHead instanceof HTMLTableRowElement) ||
    !(tableBody instanceof HTMLTableSectionElement) ||
    !status
  ) {
    throw new Error("Les éléments du catalogue d'objets sont introuvables.");
  }

  const ALL = "__all__";
  const longColumns = /^(info|effect|location|equipment)/i;
  const dataUrl = new URL("../data/items-data.json", document.currentScript.src);

  let categories = [];
  let categoryIndex = 0;
  let tableName = ALL;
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
    const countTag = document.createElement("span");
    countTag.className = "item-chip-count";
    countTag.textContent = String(count);
    chip.append(countTag);
    chip.addEventListener("click", onClick);
    return chip;
  }

  function countRows(tables) {
    return tables.reduce((total, table) => total + table.rows.length, 0);
  }

  function renderChips() {
    categoryChips.replaceChildren(
      ...categories.map((category, index) =>
        createChip(category.name, countRows(category.tables), index === categoryIndex, () => {
          categoryIndex = index;
          tableName = ALL;
          resetSort();
          renderAll();
        }),
      ),
    );

    const tables = categories[categoryIndex].tables;
    const chips = [];
    if (tables.length > 1) {
      chips.push(
        createChip("All", countRows(tables), tableName === ALL, () => {
          tableName = ALL;
          resetSort();
          renderAll();
        }),
      );
    }
    for (const table of tables) {
      chips.push(
        createChip(table.name, table.rows.length, tables.length === 1 || tableName === table.name, () => {
          tableName = table.name;
          resetSort();
          renderAll();
        }),
      );
    }
    tableChips.replaceChildren(...chips);
  }

  // Builds the visible dataset: columns + rows as { values, section }.
  function currentView() {
    const tables = categories[categoryIndex].tables;
    const selected =
      tableName === ALL || tables.length === 1
        ? tables
        : tables.filter((table) => table.name === tableName);
    const showSection = selected.length > 1;

    const columns = [];
    for (const table of selected) {
      for (const column of table.columns) {
        if (!columns.includes(column)) columns.push(column);
      }
    }

    const rows = [];
    for (const table of selected) {
      const positions = table.columns.map((column) => columns.indexOf(column));
      for (const row of table.rows) {
        const values = new Array(columns.length).fill("");
        row.forEach((value, index) => {
          values[positions[index]] = value;
        });
        rows.push({ values, section: showSection ? table.name : "" });
      }
    }
    return { columns, rows };
  }

  function resetSort() {
    sortColumn = 0;
    sortDirection = 1;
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
    const a = left.values[sortColumn] || "";
    const b = right.values[sortColumn] || "";
    if (!a && !b) return 0;
    if (!a) return 1; // empty cells always last
    if (!b) return -1;
    const numA = parseNumber(a);
    const numB = parseNumber(b);
    if (numA !== null && numB !== null) return (numA - numB) * sortDirection;
    if (numA !== null) return -sortDirection;
    if (numB !== null) return sortDirection;
    return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }) * sortDirection;
  }

  function renderRows(columns, rows) {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const filtered = rows
      .filter(
        (row) =>
          !query ||
          row.section.toLocaleLowerCase().includes(query) ||
          row.values.some((value) => value.toLocaleLowerCase().includes(query)),
      )
      .sort(compare);

    const fragment = document.createDocumentFragment();
    if (filtered.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.className = "empty-results";
      cell.colSpan = columns.length;
      cell.textContent = "No items match these filters.";
      row.append(cell);
      fragment.append(row);
    } else {
      for (const item of filtered) {
        const row = document.createElement("tr");
        item.values.forEach((value, index) => {
          const cell = document.createElement("td");
          if (longColumns.test(columns[index])) cell.classList.add("is-long");
          if (parseNumber(value) !== null) cell.classList.add("is-number");
          cell.textContent = value || "—";
          if (index === 0 && item.section) {
            const tag = document.createElement("span");
            tag.className = "item-section-tag";
            tag.textContent = item.section;
            cell.append(tag);
          }
          row.append(cell);
        });
        fragment.append(row);
      }
    }

    tableBody.replaceChildren(fragment);
    status.textContent = `${filtered.length} of ${rows.length} items`;
  }

  function renderAll() {
    renderChips();
    const { columns, rows } = currentView();
    renderHead(columns);
    renderRows(columns, rows);
  }

  async function loadItems() {
    try {
      const response = await fetch(dataUrl);
      if (!response.ok) {
        throw new Error(`Chargement des objets impossible (${response.status}).`);
      }
      const data = await response.json();
      if (!Array.isArray(data.categories) || data.categories.length === 0) {
        throw new Error("Le fichier des objets a un format invalide.");
      }
      categories = data.categories;
      renderAll();
    } catch (error) {
      status.textContent = "Items could not be loaded. Please try again later.";
      console.error("Impossible de charger le catalogue d'objets.", error);
    }
  }

  searchInput.addEventListener("input", () => {
    if (categories.length) {
      const { columns, rows } = currentView();
      renderRows(columns, rows);
    }
  });

  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    if (!categories.length) return;
    tableName = ALL;
    resetSort();
    renderAll();
  });

  loadItems();
})();
