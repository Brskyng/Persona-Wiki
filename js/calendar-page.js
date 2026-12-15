(function () {
  "use strict";

  const chips = Array.from(document.querySelectorAll("#cat-chips .item-chip"));
  const search = document.getElementById("cal-search");
  const reset = document.getElementById("reset-filters");
  const status = document.getElementById("cal-status");
  const empty = document.getElementById("cal-empty");
  const months = Array.from(document.querySelectorAll(".cal-month")).map(function (month) {
    return {
      el: month,
      days: Array.from(month.querySelectorAll(".cal-day:not(.is-empty)")).map(function (day) {
        const date = day.querySelector(".cal-dow").textContent.toLowerCase();
        return {
          el: day,
          events: Array.from(day.querySelectorAll(".cal-event")).map(function (ev) {
            return {
              el: ev,
              cat: ev.dataset.cat,
              text: (date + " " + ev.textContent).replace(/\s+/g, " ").toLowerCase()
            };
          })
        };
      })
    };
  });
  const total = months.reduce(function (sum, m) {
    return sum + m.days.reduce(function (s, d) { return s + d.events.length; }, 0);
  }, 0);
  let category = "all";

  function apply() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const filtering = category !== "all" || terms.length > 0;
    let shown = 0;

    months.forEach(function (month) {
      let monthMatches = 0;
      month.days.forEach(function (day) {
        let dayMatches = 0;
        day.events.forEach(function (ev) {
          const ok = (category === "all" || ev.cat === category) &&
            terms.every(function (t) { return ev.text.includes(t); });
          ev.el.hidden = !ok;
          if (ok) dayMatches += 1;
        });
        day.el.classList.toggle("is-dim", dayMatches === 0);
        monthMatches += dayMatches;
      });
      // Keep every month visible when nothing is filtered (February has no events).
      month.el.hidden = filtering && monthMatches === 0;
      shown += monthMatches;
    });

    empty.hidden = shown > 0;
    status.textContent = filtering ? shown + " of " + total + " events" : total + " events";
  }

  function select(value) {
    category = value;
    chips.forEach(function (chip) {
      const on = chip.dataset.filter === value;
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
