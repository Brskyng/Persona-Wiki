(() => {
  // Les pages du wiki s'ouvrent dans un calque <iframe> au-dessus du menu :
  // index.html n'est jamais déchargé, donc la musique de fond continue sans coupure.
  const wikiRoot = document.currentScript?.dataset.wikiRoot || "";
  const wikiBase = new URL(wikiRoot || "./", document.baseURI);
  const queryKey = "wiki";
  const allowedPage = /^[a-z0-9-]+\.html(\?[\w=&%.-]*)?$/i;
  const pages = new Map([
    ["Use a Skill", "skills.html"],
    ["View/Use Items", "items.html"],
    ["View/Change Equipment", "equipment.html"],
    ["View/Change Personas", "personas.html"],
    ["View Stats/Organize Party", "stats.html"],
    ["View Requests", "requests.html"],
    ["View Social Links", "social-links.html"],
    ["View Calendar", "calendar.html"],
    ["View Settings", "credits.html"],
  ]);

  const homeTitle = document.title;
  let frame = null;
  let lastOption = null;

  const wallpaper = () => document.querySelector(".wallpaper-background");

  const urlWithPage = (page) => {
    const url = new URL(window.location.href);
    if (page) url.searchParams.set(queryKey, page);
    else url.searchParams.delete(queryKey);
    return url;
  };

  const historyState = (page) => {
    const state = { ...(history.state ?? {}) };
    if (page) state.personaWikiPage = page;
    else delete state.personaWikiPage;
    return state;
  };

  const pageFromUrl = () => {
    const page = new URL(window.location.href).searchParams.get(queryKey);
    if (!page) return null;
    if (!allowedPage.test(page)) {
      console.error(`Page du wiki invalide dans l'URL : « ${page} ».`);
      return null;
    }
    return page;
  };

  const openFrame = (page) => {
    const source = new URL(page, wikiBase);

    if (frame) {
      frame.contentWindow?.location.replace(source.href);
      return;
    }

    frame = document.createElement("iframe");
    frame.className = "wiki-frame";
    frame.title = "Wiki Persona";
    frame.src = source.href;
    Object.assign(frame.style, {
      position: "fixed",
      inset: "0",
      width: "100%",
      height: "100%",
      border: "0",
      zIndex: "1000",
      background: "#000",
      opacity: "0",
      transition: "opacity 180ms ease-out",
    });
    frame.addEventListener("load", () => {
      if (frame) frame.style.opacity = "1";
      frame?.focus();
    });
    document.body.append(frame);
    frame.focus();

    const video = wallpaper();
    if (video instanceof HTMLVideoElement) video.pause();
  };

  const closeFrame = () => {
    if (!frame) return;

    frame.remove();
    frame = null;
    document.title = homeTitle;

    const video = wallpaper();
    if (video instanceof HTMLVideoElement) {
      video.play().catch(() => {});
    }
    if (lastOption?.isConnected) lastOption.focus();
  };

  const openPage = (page) => {
    history.pushState(historyState(page), "", urlWithPage(page));
    openFrame(page);
  };

  const goHome = () => {
    if (!frame) return;
    history.pushState(historyState(null), "", urlWithPage(null));
    closeFrame();
  };

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const option = event.target.closest("main button[title]");
    if (!option) return;

    const page = pages.get(option.title);
    if (!page) {
      console.error(`Aucune page n'est associée à l'option « ${option.title} ».`);
      return;
    }

    lastOption = option;
    openPage(page);
  });

  // Menu de navigation commun (.site-nav) de l'accueil : même calque, musique continue.
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest(".site-nav a[href], .site-footer a[href]");
    if (!link || (link.target && link.target !== "_self")) return;

    const page = link.getAttribute("href") || "";
    if (page === "index.html" || page === "./") {
      event.preventDefault();
      goHome();
      return;
    }
    if (!allowedPage.test(page)) return;

    event.preventDefault();
    lastOption = link;
    openPage(page);
  });

  // Messages envoyés par js/wiki-shell.js depuis la page affichée dans le calque.
  window.addEventListener("message", (event) => {
    if (!frame || event.source !== frame.contentWindow) return;

    const message = event.data;
    if (!message || typeof message !== "object") return;

    if (message.type === "persona-wiki:home") {
      goHome();
      return;
    }

    if (message.type === "persona-wiki:page") {
      if (typeof message.title === "string" && message.title) {
        document.title = message.title;
      }
      if (typeof message.page === "string" && allowedPage.test(message.page)) {
        history.replaceState(historyState(message.page), "", urlWithPage(message.page));
      }
    }
  });

  // Boutons précédent / suivant du navigateur.
  window.addEventListener("popstate", () => {
    const page = pageFromUrl();
    if (page) openFrame(page);
    else closeFrame();
  });

  // Lien direct vers une page du wiki (index.html?wiki=skills.html).
  const initialPage = pageFromUrl();
  if (initialPage) openFrame(initialPage);
})();
