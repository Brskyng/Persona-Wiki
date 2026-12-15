(() => {
  const searchInput = document.getElementById("skill-search");
  const elementFilter = document.getElementById("element-filter");
  const targetFilter = document.getElementById("target-filter");
  const resetButton = document.getElementById("reset-filters");
  const tableBody = document.getElementById("skills-rows");
  const status = document.getElementById("skills-status");

  if (
    !(searchInput instanceof HTMLInputElement) ||
    !(elementFilter instanceof HTMLSelectElement) ||
    !(targetFilter instanceof HTMLSelectElement) ||
    !(resetButton instanceof HTMLButtonElement) ||
    !(tableBody instanceof HTMLTableSectionElement) ||
    !status
  ) {
    throw new Error("Les éléments du catalogue de compétences sont introuvables.");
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

  const sortButtons = Array.from(document.querySelectorAll("[data-sort]"));
  let skills = [];
  let sortKey = "name";
  let sortDirection = 1;

  function addFilterOptions(select, values, placeholder) {
    const fragment = document.createDocumentFragment();
    const sortedValues = Array.from(values).sort((a, b) => a.localeCompare(b));

    for (const value of sortedValues) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent =
        select === elementFilter ? elementNames[value] || value : value;
      fragment.append(option);
    }

    select.replaceChildren(select.options[0], fragment);
    select.options[0].textContent = placeholder;
  }

  function getSortValue(skill, key) {
    if (key === "element") return elementNames[skill.element] || skill.element;
    if (key === "rank") {
      const rank = Number.parseInt(skill.rank, 10);
      return Number.isNaN(rank) ? skill.rank.toLowerCase() : rank;
    }
    return String(skill[key] || "").toLocaleLowerCase();
  }

  function createCell(value, className) {
    const cell = document.createElement("td");
    if (className) cell.className = className;
    cell.textContent = value || "—";
    return cell;
  }

  function render() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const selectedElement = elementFilter.value;
    const selectedTarget = targetFilter.value;
    const filteredSkills = skills
      .filter((skill) => {
        if (selectedElement && skill.element !== selectedElement) return false;
        if (selectedTarget && skill.target !== selectedTarget) return false;
        if (!query) return true;

        return [
          skill.name,
          skill.cost,
          skill.effect,
          skill.target,
          skill.rank,
          skill.learnedBy,
          skill.skillCard,
          elementNames[skill.element],
        ].some((value) => String(value || "").toLocaleLowerCase().includes(query));
      })
      .sort((a, b) => {
        const left = getSortValue(a, sortKey);
        const right = getSortValue(b, sortKey);
        if (typeof left === "number" && typeof right === "number") {
          return (left - right) * sortDirection;
        }
        return String(left).localeCompare(String(right)) * sortDirection;
      });

    const fragment = document.createDocumentFragment();
    if (filteredSkills.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.className = "empty-results";
      cell.colSpan = 8;
      cell.textContent = "No skills match these filters.";
      row.append(cell);
      fragment.append(row);
    } else {
      for (const skill of filteredSkills) {
        const row = document.createElement("tr");
        const elementCell = document.createElement("td");
        const elementTag = document.createElement("span");
        elementTag.className = `element-tag element-${skill.element}`;
        elementTag.textContent = elementNames[skill.element] || skill.element;
        elementCell.append(elementTag);

        row.append(
          elementCell,
          createCell(skill.name),
          createCell(skill.cost),
          createCell(skill.effect),
          createCell(skill.target),
          createCell(skill.rank),
          createCell(skill.learnedBy),
          createCell(skill.skillCard),
        );
        fragment.append(row);
      }
    }

    tableBody.replaceChildren(fragment);
    status.textContent = `${filteredSkills.length} of ${skills.length} skills`;
  }

  async function loadSkills() {
    const dataUrl = new URL("../data/skills-data.json", document.currentScript.src);

    try {
      const response = await fetch(dataUrl);
      if (!response.ok) {
        throw new Error(`Chargement des compétences impossible (${response.status}).`);
      }

      const data = await response.json();
      if (!Array.isArray(data.skills)) {
        throw new Error("Le fichier des compétences a un format invalide.");
      }

      skills = data.skills;
      addFilterOptions(
        elementFilter,
        new Set(skills.map((skill) => skill.element)),
        "All elements",
      );
      addFilterOptions(
        targetFilter,
        new Set(skills.map((skill) => skill.target)),
        "All targets",
      );
      render();
    } catch (error) {
      status.textContent = "Skills could not be loaded. Please try again later.";
      console.error("Impossible de charger le catalogue de compétences.", error);
    }
  }

  searchInput.addEventListener("input", render);
  elementFilter.addEventListener("change", render);
  targetFilter.addEventListener("change", render);
  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    elementFilter.value = "";
    targetFilter.value = "";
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

      for (const candidate of sortButtons) {
        const header = candidate.closest("th");
        if (header) {
          header.setAttribute(
            "aria-sort",
            candidate === button
              ? sortDirection === 1
                ? "ascending"
                : "descending"
              : "none",
          );
        }
      }

      render();
    });
  }

  loadSkills();
})();
