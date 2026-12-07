(() => {
  const wikiRoot = document.currentScript?.dataset.wikiRoot || "";
  const pages = new Map([
    ["Use a Skill", "skills.html"],
    ["View/Use Items", "items.html"],
    ["View/Change Equipment", "equipment.html"],
    ["View/Change Personas", "personas.html"],
    ["View Stats/Organize Party", "stats.html"],
    ["View Requests", "requests.html"],
    ["View Social Links", "social-links.html"],
    ["View Calendar", "calendar.html"],
    ["View Settings", "settings.html"],
  ]);

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const option = event.target.closest("main button[title]");
    if (!option) return;

    const page = pages.get(option.title);
    if (!page) {
      console.error(`Aucune page n'est associée à l'option « ${option.title} ».`);
      return;
    }

    const destination = new URL(
      `${wikiRoot}wiki/${page}`,
      document.baseURI,
    );
    destination.searchParams.set("navigation", Date.now().toString());
    window.location.assign(destination);
  });
})();
