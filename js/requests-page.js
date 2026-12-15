// Requests page: filter Elizabeth's requests by period chip and by search text.
(function () {
  "use strict";

  var chips = document.querySelectorAll("#period-chips .item-chip");
  var search = document.getElementById("rq-search");
  var reset = document.getElementById("reset-filters");
  var status = document.getElementById("rq-status");
  var empty = document.getElementById("rq-empty");
  var sections = document.querySelectorAll(".rq-period");
  var period = "all";

  var quests = Array.prototype.map.call(document.querySelectorAll(".rq-quest"), function (el) {
    return { el: el, text: el.textContent.replace(/\s+/g, " ").toLowerCase() };
  });

  function apply() {
    var terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var total = 0;

    sections.forEach(function (section) {
      var inPeriod = period === "all" || section.dataset.period === period;
      var shown = 0;

      section.querySelectorAll(".rq-quest").forEach(function (el) {
        var q = quests.find(function (item) { return item.el === el; });
        var match = inPeriod && terms.every(function (t) { return q.text.indexOf(t) !== -1; });
        el.hidden = !match;
        if (match) shown += 1;
      });

      section.hidden = shown === 0;
      total += shown;
    });

    empty.hidden = total !== 0;
    status.textContent = total === quests.length
      ? quests.length + " requests"
      : total + " of " + quests.length + " requests";
  }

  function select(value) {
    period = value;
    chips.forEach(function (chip) {
      var on = chip.dataset.filter === value;
      chip.classList.toggle("is-selected", on);
      chip.setAttribute("aria-pressed", on ? "true" : "false");
    });
    apply();
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () { select(chip.dataset.filter); });
  });

  search.addEventListener("input", apply);

  reset.addEventListener("click", function () {
    search.value = "";
    select("all");
  });

  apply();
})();
