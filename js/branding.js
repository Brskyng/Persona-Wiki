(() => {
  const creatorLink = 'a[href="https://deltea.space"]';

  function updateAttribution() {
    const links = document.querySelectorAll(creatorLink);
    if (links.length === 0) return false;

    links.forEach((link) => {
      link.textContent = "By Brskyng";
      link.removeAttribute("href");
    });

    return true;
  }

  if (updateAttribution()) return;

  const observer = new MutationObserver(() => {
    if (updateAttribution()) observer.disconnect();
  });

  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
