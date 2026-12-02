const categoryHoverSound = new Audio(
  new URL("./sfx/navigation.wav", document.currentScript.src).href,
);
categoryHoverSound.preload = "auto";
categoryHoverSound.volume = 0.5;

const hoverSoundNotice = document.getElementById("music-autoplay-notice");

document.addEventListener("pointerover", (event) => {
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
