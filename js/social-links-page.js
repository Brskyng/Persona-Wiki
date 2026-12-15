// Social Links page: the chips, the table and the tips are written in social-links.html.
// This script only filters and sorts the rows that are already there.
(() => {
  const form = document.querySelector(".item-filters");
  const chips = document.querySelectorAll("#type-chips [data-filter]");
  const searchInput = document.getElementById("sl-search");
  const resetButton = document.getElementById("reset-filters");
  const headers = document.querySelectorAll("#sl-head th");
  const tableBody = document.getElementById("sl-rows");
  const status = document.getElementById("sl-status");

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // The in-game year runs from April to the following March.
  function dateKey(text) {
    const match = /^([A-Z][a-z]{2})\s+(\d{1,2})$/.exec(String(text).trim());
    if (!match) return Number.MAX_SAFE_INTEGER;
    const month = MONTHS.indexOf(match[1]);
    if (month < 0) return Number.MAX_SAFE_INTEGER;
    return ((month - 3 + 12) % 12) * 100 + Number(match[2]);
  }

  // Text of a cell without its extra tags (type, note...).
  function firstText(cell) {
    return cell.firstChild ? cell.firstChild.textContent : "";
  }

  // Read each row once. The rows are written in "No." order.
  const links = Array.from(tableBody.rows, (row) => {
    const cells = row.cells;
    const note = cells[4].querySelector(".sl-note");
    const memento = cells[7].querySelector(".sl-reward-memento");
    return {
      row,
      number: Number(row.dataset.number),
      type: row.dataset.type,
      romance: cells[2].querySelector(".is-romance") !== null,
      numeral: cells[0].textContent,
      arcana: cells[1].textContent,
      person: firstText(cells[2]),
      start: cells[3].textContent,
      requirement: firstText(cells[4]),
      note: note ? note.textContent : "",
      availability: cells[5].textContent,
      location: cells[6].textContent,
      ultimate: cells[7].querySelector(".sl-reward-ultimate").textContent,
      memento: memento ? memento.textContent.replace("Memento: ", "") : "",
    };
  });

  const FILTERS = {
    all: () => true,
    automatic: (link) => link.type === "automatic",
    requirement: (link) => link.type === "requirement",
    free: (link) => link.type === "free",
    romance: (link) => link.romance,
  };

  // Same order as the table columns.
  const SORT_KEYS = [
    (link) => link.number,
    (link) => link.arcana,
    (link) => link.person,
    (link) => dateKey(link.start),
    (link) => link.requirement,
    (link) => link.availability,
    (link) => link.location,
    (link) => link.ultimate,
  ];

  const emptyRow = document.createElement("tr");
  const emptyCell = emptyRow.insertCell();
  emptyCell.className = "empty-results";
  emptyCell.colSpan = headers.length;
  emptyCell.textContent = "No social links match these filters.";

  let filterId = "all";
  let sortColumn = 0;
  let sortDirection = 1;

  function compare(left, right) {
    const key = SORT_KEYS[sortColumn];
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
    ].some((value) => value.toLocaleLowerCase().includes(query));
  }

  function updateChips() {
    for (const chip of chips) {
      const selected = chip.dataset.filter === filterId;
      chip.classList.toggle("is-selected", selected);
      chip.setAttribute("aria-pressed", String(selected));
    }
  }

  function updateHeaders() {
    headers.forEach((header, index) => {
      let sort = "none";
      if (index === sortColumn) sort = sortDirection === 1 ? "ascending" : "descending";
      header.setAttribute("aria-sort", sort);
    });
  }

  function renderRows() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const filtered = links
      .filter((link) => FILTERS[filterId](link) && matches(link, query))
      .sort(compare);

    if (filtered.length === 0) {
      tableBody.replaceChildren(emptyRow);
    } else {
      tableBody.replaceChildren(...filtered.map((link) => link.row));
    }
    status.textContent = `${filtered.length} of ${links.length} social links`;
  }

  for (const chip of chips) {
    chip.addEventListener("click", () => {
      filterId = chip.dataset.filter;
      updateChips();
      renderRows();
    });
  }

  headers.forEach((header, index) => {
    header.querySelector("button").addEventListener("click", () => {
      if (sortColumn === index) {
        sortDirection *= -1;
      } else {
        sortColumn = index;
        sortDirection = 1;
      }
      updateHeaders();
      renderRows();
    });
  });

  form.addEventListener("submit", (event) => event.preventDefault());
  searchInput.addEventListener("input", renderRows);

  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    filterId = "all";
    sortColumn = 0;
    sortDirection = 1;
    updateChips();
    updateHeaders();
    renderRows();
  });

  // The browser may restore the search field after a reload: apply it.
  renderRows();
})();
