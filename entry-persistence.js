(() => {
  const keys = {
    entered: "persona-wiki:menu-entered",
    music: "persona-wiki:music-enabled",
    sfx: "persona-wiki:sfx-enabled",
  };

  function readPreference(key) {
    try {
      const value = sessionStorage.getItem(key);
      if (value === null) return undefined;
      if (value === "true") return true;
      if (value === "false") return false;
      console.error(`Préférence enregistrée invalide : ${key}.`);
    } catch (error) {
      console.error(`Impossible de lire la préférence ${key}.`, error);
    }

    return undefined;
  }

  function savePreference(key, value) {
    try {
      sessionStorage.setItem(key, String(value));
    } catch (error) {
      console.error(`Impossible d'enregistrer la préférence ${key}.`, error);
    }
  }

  function getMenuButtons() {
    const buttons = [...document.querySelectorAll("main button")];
    return {
      enter: buttons.find((button) => button.textContent.trim().startsWith("ENTER")),
      music: buttons.find((button) => button.textContent.includes("Toggle Music")),
      sfx: buttons.find((button) => button.textContent.includes("Toggle SFX")),
    };
  }

  function getToggleValue(button) {
    const label = button.textContent.trim();
    if (label.endsWith("On")) return true;
    if (label.endsWith("Off")) return false;
    return undefined;
  }

  let hasEntered = readPreference(keys.entered) === true;
  const musicPreference = readPreference(keys.music);
  const sfxPreference = readPreference(keys.sfx);

  document.addEventListener(
    "click",
    (event) => {
      if (!(event.target instanceof Element)) return;

      const button = event.target.closest("main button");
      if (!button) return;

      const label = button.textContent.trim();
      if (label.startsWith("ENTER")) {
        hasEntered = true;
        savePreference(keys.entered, true);
        return;
      }

      const key = label.includes("Toggle Music")
        ? keys.music
        : label.includes("Toggle SFX")
          ? keys.sfx
          : undefined;
      if (!key) return;

      window.setTimeout(() => {
        const currentButton = getMenuButtons()[key === keys.music ? "music" : "sfx"];
        const value = currentButton && getToggleValue(currentButton);
        if (value !== undefined) savePreference(key, value);
      }, 0);
    },
    true,
  );

  if (!hasEntered) return;

  let autoEntryStarted = false;
  const observer = new MutationObserver(() => {
    enterMenuIfReady();
  });

  function restorePreference(button, preference) {
    if (preference === undefined) return;

    const currentValue = getToggleValue(button);
    if (currentValue === undefined) {
      console.error("Impossible de lire l'état d'une option audio.");
      return;
    }

    if (currentValue !== preference) button.click();
  }

  function enterMenuIfReady() {
    if (autoEntryStarted) return;

    const buttons = getMenuButtons();
    if (!buttons.enter || !buttons.music || !buttons.sfx) return;

    autoEntryStarted = true;
    observer.disconnect();
    restorePreference(buttons.music, musicPreference);
    restorePreference(buttons.sfx, sfxPreference);

    window.setTimeout(() => {
      const enterButton = getMenuButtons().enter;
      if (!enterButton) {
        console.error("Le bouton d'entrée du menu est introuvable.");
        return;
      }

      enterButton.click();
    }, 0);
  }

  observer.observe(document.documentElement, { childList: true, subtree: true });
  enterMenuIfReady();
})();
