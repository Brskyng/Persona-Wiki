(function () {
  "use strict";

  const MONTH_NAMES = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  const chips = Array.from(document.querySelectorAll("#cat-chips .item-chip"));
  const search = document.getElementById("cal-search");
  const reset = document.getElementById("reset-filters");
  const status = document.getElementById("cal-status");
  const empty = document.getElementById("cal-empty");
  const nav = document.getElementById("cal-nav");
  const tabsBox = document.getElementById("cal-tabs");
  const prev = document.getElementById("cal-prev");
  const next = document.getElementById("cal-next");
  const picker = document.getElementById("cal-date");

  const months = Array.from(document.querySelectorAll(".cal-month")).map(function (month) {
    // The heading starts with "April 2009": read the month and the year from it.
    const title = month.querySelector("h2").firstChild.textContent.trim();
    const parts = title.split(" ");
    return {
      el: month,
      title: title,
      index: MONTH_NAMES.indexOf(parts[0]),
      year: Number(parts[1]),
      matches: 0,
      allDays: Array.from(month.querySelectorAll(".cal-day")),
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
  let current = 0;
  let selectedDay = null;

  // One button per month, with its short name and its number of events.
  const tabs = months.map(function (month, i) {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "cal-tab";
    tab.title = month.title;
    tab.setAttribute("aria-pressed", "false");

    if (i === 0 || month.index === 0) {
      const year = document.createElement("span");
      year.className = "cal-tab-year";
      year.textContent = month.year;
      tab.appendChild(year);
      tab.classList.add("is-year-start");
    }

    const name = document.createElement("span");
    name.className = "cal-tab-name";
    name.textContent = MONTH_NAMES[month.index].slice(0, 3);
    tab.appendChild(name);

    const count = document.createElement("span");
    count.className = "cal-tab-count";
    tab.appendChild(count);

    tab.addEventListener("click", function () { showMonth(i); });
    tabsBox.appendChild(tab);
    return tab;
  });

  function twoDigits(n) {
    return (n < 10 ? "0" : "") + n;
  }

  // Date input value, built by hand to avoid time zone shifts.
  function isoDate(month, day) {
    return month.year + "-" + twoDigits(month.index + 1) + "-" + twoDigits(day);
  }

  function clearSelection() {
    if (!selectedDay) return;
    selectedDay.classList.remove("is-selected");
    selectedDay.removeAttribute("aria-current");
    selectedDay = null;
  }

  // Keep the selected tab visible when the strip scrolls sideways.
  function revealTab(tab) {
    const start = tab.offsetLeft;
    const end = start + tab.offsetWidth;
    if (start < tabsBox.scrollLeft) {
      tabsBox.scrollLeft = start - 12;
    } else if (end > tabsBox.scrollLeft + tabsBox.clientWidth) {
      tabsBox.scrollLeft = end - tabsBox.clientWidth + 12;
    }
  }

  function showMonth(i) {
    if (i < 0 || i >= months.length) return;
    const direction = i > current ? "next" : i < current ? "prev" : "";
    current = i;
    clearSelection();

    months.forEach(function (month, j) { month.el.hidden = j !== i; });
    tabs.forEach(function (tab, j) {
      const on = j === i;
      tab.classList.toggle("is-selected", on);
      tab.setAttribute("aria-pressed", on ? "true" : "false");
    });
    prev.disabled = i === 0;
    next.disabled = i === months.length - 1;
    picker.value = isoDate(months[i], 1);
    revealTab(tabs[i]);

    if (direction) {
      const el = months[i].el;
      el.dataset.dir = direction;
      el.classList.remove("is-entering");
      void el.offsetWidth; // restart the slide animation
      el.classList.add("is-entering");
    }
  }

  function selectDay(monthIndex, dayNumber) {
    const day = months[monthIndex].allDays[dayNumber - 1];
    if (!day) return;
    if (monthIndex !== current) showMonth(monthIndex);
    clearSelection();
    selectedDay = day;
    day.classList.add("is-selected");
    day.setAttribute("aria-current", "date");
    picker.value = isoDate(months[monthIndex], dayNumber);
  }

  function apply() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const filtering = category !== "all" || terms.length > 0;
    let shown = 0;

    months.forEach(function (month, i) {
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
      month.matches = monthMatches;
      tabs[i].querySelector(".cal-tab-count").textContent = monthMatches;
      tabs[i].classList.toggle("is-empty", monthMatches === 0);
      tabs[i].setAttribute("aria-label", month.title + ", " + monthMatches +
        (monthMatches === 1 ? " event" : " events"));
      shown += monthMatches;
    });

    // If the open month has nothing left to show, open the closest month that does.
    if (filtering && shown > 0 && months[current].matches === 0) {
      for (let step = 1; step < months.length; step += 1) {
        if (months[current + step] && months[current + step].matches > 0) {
          showMonth(current + step);
          break;
        }
        if (months[current - step] && months[current - step].matches > 0) {
          showMonth(current - step);
          break;
        }
      }
    }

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

  prev.addEventListener("click", function () { showMonth(current - 1); });
  next.addEventListener("click", function () { showMonth(current + 1); });

  picker.addEventListener("change", function () {
    const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(picker.value);
    if (!parts) return;
    const year = Number(parts[1]);
    const monthIndex = Number(parts[2]) - 1;
    const i = months.findIndex(function (month) {
      return month.year === year && month.index === monthIndex;
    });
    if (i === -1) return;
    selectDay(i, Number(parts[3]));
    if (selectedDay) selectedDay.scrollIntoView({ block: "nearest" });
  });

  months.forEach(function (month, i) {
    month.allDays.forEach(function (day, d) {
      day.addEventListener("click", function () { selectDay(i, d + 1); });
    });
  });

  // Left and right arrows change month, except while typing in a field.
  document.addEventListener("keydown", function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.target.closest && event.target.closest("input, textarea, select")) return;
    event.preventDefault();
    showMonth(current + (event.key === "ArrowLeft" ? -1 : 1));
    if (tabsBox.contains(document.activeElement)) tabs[current].focus();
  });

  // The navigation needs this script: without it every month stays listed.
  nav.hidden = false;
  document.querySelector(".cal-list").classList.add("is-paged");
  showMonth(0);
  apply();
})();
