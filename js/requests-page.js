// Requests page: filter Elizabeth's requests by period chip and by search text.
(function () {
  "use strict";

  var chips = document.querySelectorAll("#period-chips .item-chip");
  var search = document.getElementById("rq-search");
  var reset = document.getElementById("reset-filters");
  var status = document.getElementById("rq-status");
  var empty = document.getElementById("rq-empty");
  var period = "all";
  var count = 0;

  // Read each period once, with the searchable text of its requests.
  var sections = Array.prototype.map.call(document.querySelectorAll(".rq-period"), function (section) {
    var quests = Array.prototype.map.call(section.querySelectorAll(".rq-quest"), function (el) {
      return { el: el, text: el.textContent.replace(/\s+/g, " ").toLowerCase() };
    });
    count += quests.length;
    return { el: section, period: section.dataset.period, quests: quests };
  });

  function apply() {
    var terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var total = 0;

    sections.forEach(function (section) {
      var inPeriod = period === "all" || section.period === period;
      var shown = 0;

      section.quests.forEach(function (q) {
        var match = inPeriod && terms.every(function (t) { return q.text.indexOf(t) !== -1; });
        q.el.hidden = !match;
        if (match) shown += 1;
      });

      section.el.hidden = shown === 0;
      total += shown;
    });

    empty.hidden = total !== 0;
    status.textContent = total === count
      ? count + " requests"
      : total + " of " + count + " requests";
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

  search.form.addEventListener("submit", function (event) { event.preventDefault(); });
  search.addEventListener("input", apply);

  reset.addEventListener("click", function () {
    search.value = "";
    select("all");
  });

  apply();
})();
