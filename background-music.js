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
  backgroundMusic.volume = 0.4;

  const musicStarted = () => {
    musicNotice.textContent = "";
    enableMusicButton.hidden = true;
    document.removeEventListener("pointerdown", handlePointerDown, true);
    document.removeEventListener("keydown", handleKeyDown, true);
  };

  const musicBlocked = () => {
    musicNotice.textContent =
      "Le navigateur bloque le démarrage automatique. Clique sur Activer la musique.";
    enableMusicButton.hidden = false;
  };

  const startBackgroundMusic = () => {
    if (!backgroundMusic.paused || playAttempt) return;

    playAttempt = backgroundMusic
      .play()
      .then(musicStarted)
      .catch((error) => {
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

  backgroundMusic.addEventListener("playing", musicStarted);
  backgroundMusic.addEventListener("error", () => {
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
