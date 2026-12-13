(() => {
  const backgroundMusic = document.getElementById("background-music");

  if (!(backgroundMusic instanceof HTMLAudioElement)) {
    throw new Error("L'élément de musique de fond est introuvable.");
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

    document.removeEventListener("pointerdown", handlePointerDown, true);
    document.removeEventListener("keydown", handleKeyDown, true);
  };

  const startBackgroundMusic = () => {
    if (!musicEnabled || !backgroundMusic.paused || playAttempt) return;

    playAttempt = backgroundMusic
      .play()
      .then(musicStarted)
      .catch((error) => {
        if (!musicEnabled) return;

        if (error.name === "NotAllowedError") return;
        console.error("Impossible de démarrer la musique de fond.", error);
      })
      .finally(() => {
        playAttempt = undefined;
      });
  };

  function handlePointerDown() {
    startBackgroundMusic();
  }

  function handleKeyDown() {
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
  });

  backgroundMusic.addEventListener("playing", musicStarted);
  backgroundMusic.addEventListener("error", () => {
    if (!musicEnabled) return;

    console.error(
      "Impossible de charger la musique de fond.",
      backgroundMusic.error,
    );
  });
  document.addEventListener("pointerdown", handlePointerDown, true);
  document.addEventListener("keydown", handleKeyDown, true);

  // Clics et touches faits dans une page du wiki (calque <iframe>, voir wiki-navigation.js).
  window.addEventListener("message", (event) => {
    if (event.data?.type !== "persona-wiki:gesture") return;
    if (!(event.source && event.source.parent === window)) return;
    startBackgroundMusic();
  });

  if (!backgroundMusic.paused) {
    musicStarted();
  } else {
    startBackgroundMusic();
  }
})();
