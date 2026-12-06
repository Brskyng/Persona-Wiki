(() => {
  const backgroundMusic = document.getElementById("background-music");
  const musicNotice = document.getElementById("music-autoplay-notice");
  const enableMusicButton = document.getElementById("music-enable-button");

  if (
    !(backgroundMusic instanceof HTMLAudioElement) ||
    !musicNotice ||
    !(enableMusicButton instanceof HTMLButtonElement)
  ) {
    throw new Error("Les éléments de musique de fond sont introuvables.");
  }

  let playAttempt;
  let musicEnabled = true;
  backgroundMusic.volume = 0.4;

  try {
    const savedPreference = sessionStorage.getItem("persona-wiki:music-enabled");
    if (savedPreference === "true") musicEnabled = true;
    if (savedPreference === "false") musicEnabled = false;
    if (savedPreference !== null && savedPreference !== "true" && savedPreference !== "false") {
      console.error("Préférence de musique enregistrée invalide.");
    }
  } catch (error) {
    console.error("Impossible de lire la préférence de musique.", error);
  }

  const musicStarted = () => {
    if (!musicEnabled) {
      backgroundMusic.pause();
      return;
    }

    musicNotice.textContent = "";
    enableMusicButton.hidden = true;
    document.removeEventListener("pointerdown", handlePointerDown, true);
    document.removeEventListener("keydown", handleKeyDown, true);
  };

  const musicBlocked = () => {
    if (!musicEnabled) return;

    musicNotice.textContent =
      "Le navigateur bloque le démarrage automatique. Clique sur Activer la musique.";
    enableMusicButton.hidden = false;
  };

  const startBackgroundMusic = () => {
    if (!musicEnabled || !backgroundMusic.paused || playAttempt) return;

    playAttempt = backgroundMusic
      .play()
      .then(musicStarted)
      .catch((error) => {
        if (!musicEnabled) return;

        if (error.name === "NotAllowedError") {
          musicBlocked();
          return;
        }

        musicNotice.textContent = "La musique de fond n'a pas pu démarrer.";
        enableMusicButton.hidden = false;
        console.error("Impossible de démarrer la musique de fond.", error);
      })
      .finally(() => {
        playAttempt = undefined;
      });
  };

  function handlePointerDown(event) {
    if (event.target !== enableMusicButton) startBackgroundMusic();
  }

  function handleKeyDown(event) {
    if (
      event.target === enableMusicButton &&
      (event.key === "Enter" || event.key === " ")
    ) {
      return;
    }

    startBackgroundMusic();
  }

  document.addEventListener("menu-music-toggle", (event) => {
    const enabled = event.detail?.enabled;
    if (typeof enabled !== "boolean") {
      console.error("Événement de toggle music invalide.", event);
      return;
    }

    musicEnabled = enabled;
    if (musicEnabled) {
      startBackgroundMusic();
      return;
    }

    backgroundMusic.pause();
    musicNotice.textContent = "";
    enableMusicButton.hidden = true;
  });

  backgroundMusic.addEventListener("playing", musicStarted);
  backgroundMusic.addEventListener("error", () => {
    if (!musicEnabled) return;

    musicNotice.textContent = "Le fichier de musique de fond n'a pas pu être chargé.";
    enableMusicButton.hidden = false;
    console.error(
      "Impossible de charger la musique de fond.",
      backgroundMusic.error,
    );
  });
  enableMusicButton.addEventListener("click", startBackgroundMusic);
  document.addEventListener("pointerdown", handlePointerDown, true);
  document.addEventListener("keydown", handleKeyDown, true);

  if (!backgroundMusic.paused) {
    musicStarted();
  } else {
    startBackgroundMusic();
  }
})();
