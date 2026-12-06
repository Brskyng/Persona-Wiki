(() => {
  const siteRoot = new URL(".", document.currentScript.src);
  const transitionSource = new URL("p3r-sideways-transition.webp", siteRoot);
  const transitionDuration = 1833;
  const transitionParameter = "p3r-transition";
  let navigating = false;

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

  function showArrivalTransition() {
    const overlay = document.createElement("div");
    const image = document.createElement("img");
    let timerStarted = false;
    let fallback;

    overlay.className = "page-transition";
    overlay.setAttribute("aria-hidden", "true");

    const finish = () => {
      window.clearTimeout(fallback);
      overlay.remove();
    };

    const finishAfterTransition = () => {
      if (timerStarted) return;
      timerStarted = true;
      window.clearTimeout(fallback);
      window.setTimeout(finish, transitionDuration);
    };

    image.alt = "";
    image.draggable = false;
    image.addEventListener("load", finishAfterTransition, { once: true });
    image.addEventListener("error", () => {
      console.error("Impossible de charger l'image animée de transition.");
      finish();
    }, { once: true });

    overlay.append(image);
    document.body.append(overlay);
    fallback = window.setTimeout(() => {
      console.error("L'image animée de transition n'a pas pu être chargée à temps.");
      finish();
    }, 4000);
    image.src = transitionSource.href;

    if (image.complete && image.naturalWidth) finishAfterTransition();
  }

  const currentUrl = new URL(window.location.href);
  if (currentUrl.searchParams.get(transitionParameter) === "1") {
    currentUrl.searchParams.delete(transitionParameter);
    window.history.replaceState(window.history.state, "", currentUrl);
    showArrivalTransition();
  }

  function navigateWithTransition(destination) {
    if (navigating) return;

    navigating = true;
    destination.searchParams.set(transitionParameter, "1");
    window.location.assign(destination.href);
  }

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const option = event.target.closest("main button[title]");
    if (option) {
      const page = sections.get(option.title);
      if (!page) {
        console.error(`Aucune page n'est associée à l'option « ${option.title} ».`);
        return;
      }

      event.preventDefault();
      navigateWithTransition(new URL(`sections/${page}`, siteRoot));
      return;
    }

    const link = event.target.closest("a[href]");
    if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

    const destination = new URL(link.href, document.baseURI);
    if (destination.origin !== window.location.origin || !destination.pathname.endsWith(".html")) return;

    event.preventDefault();
    navigateWithTransition(destination);
  }, true);
})();
