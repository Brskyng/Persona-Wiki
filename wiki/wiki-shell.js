(() => {
  // Les pages du wiki vivent dans le calque <iframe> d'index.html, qui garde la musique.
  const homeUrl = new URL("../index.html", window.location.href);
  const pagePath = () => {
    const file = window.location.pathname.split("/").pop() || "";
    return `${file}${window.location.search}`;
  };

  // Ouverte seule (lien direct, favori…) : on passe par l'accueil pour avoir la musique.
  if (window.top === window) {
    homeUrl.searchParams.set("wiki", pagePath());
    window.location.replace(homeUrl);
    return;
  }

  const notifyShell = (message) => {
    window.parent.postMessage(message, "*");
  };

  const isHomeLink = (link) => {
    const url = new URL(link.href, window.location.href);
    if (url.origin !== homeUrl.origin) return false;
    const rootPath = homeUrl.pathname.replace(/index\.html$/, "");
    return url.pathname === homeUrl.pathname || url.pathname === rootPath;
  };

  // « Back to home » ferme le calque au lieu de recharger l'accueil.
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest("a[href]");
    if (!link || (link.target && link.target !== "_self")) return;
    if (!isHomeLink(link)) return;

    event.preventDefault();
    notifyShell({ type: "persona-wiki:home" });
  });

  // Les clics dans le calque n'atteignent pas l'accueil : on lui signale le geste
  // pour qu'il puisse lancer la musique si le navigateur l'avait bloquée.
  const forwardGesture = () => notifyShell({ type: "persona-wiki:gesture" });
  document.addEventListener("pointerdown", forwardGesture, true);
  document.addEventListener("keydown", forwardGesture, true);

  const announcePage = () => {
    notifyShell({ type: "persona-wiki:page", page: pagePath(), title: document.title });
  };

  const start = () => {
    announcePage();
    // Certaines pages (fiche de Persona) changent leur titre après chargement.
    const title = document.querySelector("title");
    if (title) new MutationObserver(announcePage).observe(title, { childList: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
