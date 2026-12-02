(() => {
  const categoryHoverSound = new Audio(
    new URL("./sfx/navigation.wav", document.currentScript.src).href,
  );
  categoryHoverSound.preload = "auto";
  categoryHoverSound.volume = 0.5;

  const hoverSoundNotice = document.getElementById("music-autoplay-notice");
  let soundEffectsEnabled = true;

  document.addEventListener("menu-sfx-toggle", (event) => {
    const enabled = event.detail?.enabled;
    if (typeof enabled !== "boolean") {
      console.error("Événement de toggle SFX invalide.", event);
      return;
    }

    soundEffectsEnabled = enabled;
    if (!soundEffectsEnabled) {
      categoryHoverSound.pause();
      categoryHoverSound.currentTime = 0;
    }
  });

  document.addEventListener("pointerover", (event) => {
    if (!soundEffectsEnabled) return;

    const target = event.target;
    if (!(target instanceof Element)) return;

    const categoryButton = target.closest("main button[title]");
    if (!categoryButton) return;
    if (
      event.relatedTarget instanceof Node &&
      categoryButton.contains(event.relatedTarget)
    ) {
      return;
    }

    categoryHoverSound.currentTime = 0;
    categoryHoverSound.play().catch((error) => {
      if (error.name === "NotAllowedError") {
        if (hoverSoundNotice) {
          hoverSoundNotice.textContent = "Clique sur la page pour activer les sons.";
        }
        return;
      }

      console.error("Impossible de jouer le son de survol.", error);
    });
  });
})();
