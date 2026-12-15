// Skills page: the table is written in skills.html.
// This script only filters and sorts the rows that are already there.
(() => {
  const form = document.querySelector(".skill-filters");
  const searchInput = document.getElementById("skill-search");
  const elementFilter = document.getElementById("element-filter");
  const targetFilter = document.getElementById("target-filter");
  const resetButton = document.getElementById("reset-filters");
  const tableBody = document.getElementById("skills-rows");
  const status = document.getElementById("skills-status");
  const sortButtons = document.querySelectorAll("[data-sort]");

  // Same order as the table columns.
  const columns = ["element", "name", "cost", "effect", "target", "rank", "learnedBy", "skillCard"];

  // Read each row once. "—" is only the placeholder of an empty cell.
  const skills = Array.from(tableBody.rows, (row) => {
    const values = {};
    columns.forEach((key, index) => {
      const text = row.cells[index].textContent;
      values[key] = text === "—" ? "" : text;
    });
    const searchTexts = Object.values(values).map((value) => value.toLocaleLowerCase());
    return { row, values, searchTexts, order: Number(row.dataset.order) };
  });

  const emptyRow = document.createElement("tr");
  const emptyCell = emptyRow.insertCell();
  emptyCell.className = "empty-results";
  emptyCell.colSpan = columns.length;
  emptyCell.textContent = "No skills match these filters.";

  let sortKey = "name";
  let sortDirection = 1;

  function getSortValue(skill) {
    const value = skill.values[sortKey];
    if (sortKey === "element") return value;
    if (sortKey === "rank") {
      const rank = Number.parseInt(value, 10);
      return Number.isNaN(rank) ? value.toLowerCase() : rank;
    }
    return value.toLocaleLowerCase();
  }

  // Equal values keep the original order of the data (data-order).
  function compareSkills(a, b) {
    const left = getSortValue(a);
    const right = getSortValue(b);
    const result = typeof left === "number" && typeof right === "number"
      ? left - right
      : String(left).localeCompare(String(right));
    return result * sortDirection || a.order - b.order;
  }

  function matchesFilters(skill, query) {
    if (elementFilter.value && skill.values.element !== elementFilter.value) return false;
    if (targetFilter.value && skill.values.target !== targetFilter.value) return false;
    return !query || skill.searchTexts.some((text) => text.includes(query));
  }

  function render() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const visibleSkills = skills
      .filter((skill) => matchesFilters(skill, query))
      .sort(compareSkills);

    if (visibleSkills.length === 0) {
      tableBody.replaceChildren(emptyRow);
    } else {
      tableBody.replaceChildren(...visibleSkills.map((skill) => skill.row));
    }
    status.textContent = `${visibleSkills.length} of ${skills.length} skills`;
  }

  form.addEventListener("submit", (event) => event.preventDefault());
  searchInput.addEventListener("input", render);
  elementFilter.addEventListener("change", render);
  targetFilter.addEventListener("change", render);
  resetButton.addEventListener("click", () => {
    form.reset();
    render();
  });

  for (const button of sortButtons) {
    button.addEventListener("click", () => {
      if (sortKey === button.dataset.sort) {
        sortDirection *= -1;
      } else {
        sortKey = button.dataset.sort;
        sortDirection = 1;
      }

      const direction = sortDirection === 1 ? "ascending" : "descending";
      for (const other of sortButtons) {
        other.closest("th").setAttribute("aria-sort", other === button ? direction : "none");
      }
      render();
    });
  }

  // The browser may restore the fields after a reload: apply them.
  render();
})();
