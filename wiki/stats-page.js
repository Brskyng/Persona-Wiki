(function () {
  "use strict";

  var chips = document.querySelectorAll("#stat-chips .item-chip");
  var sections = document.querySelectorAll(".st-stat");

  function show(filter) {
    chips.forEach(function (chip) {
      var on = chip.dataset.filter === filter;
      chip.classList.toggle("is-selected", on);
      chip.setAttribute("aria-pressed", on ? "true" : "false");
    });
    sections.forEach(function (section) {
      section.hidden = filter !== "all" && section.dataset.stat !== filter;
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      show(chip.dataset.filter);
    });
  });
})();
