(() => {
  const sectionRoot = document.currentScript?.dataset.sectionRoot || "";
  const sections = new Map([
    ["Use a Skill", "skill.html"],
    ["View/Use Items", "item.html"],
    ["View/Change Equipment", "equip.html"],
    ["View/Change Personas", "persona.html"],
    ["View Stats/Organize Party", "stats.html"],
    ["View Requests", "quest.html"],
    ["View Social Links", "social-link.html"],
    ["View Calendar", "calendar.html"],
    ["View Settings", "system.html"],
  ]);

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const option = event.target.closest("main button[title]");
    if (!option) return;

    const page = sections.get(option.title);
    if (!page) {
      console.error(`Aucune page n'est associée à l'option « ${option.title} ».`);
      return;
    }

    const destination = new URL(
      `${sectionRoot}sections/${page}`,
      document.baseURI,
    );
    destination.searchParams.set("navigation", Date.now().toString());
    window.location.assign(destination);
  });
})();
