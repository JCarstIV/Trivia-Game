const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (document.body.classList.contains("win-page") && !prefersReducedMotion) {
  const colors = ["#ffd276", "#ff9e73", "#b9adff", "#9fe3c1", "#fff1ad"];
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 48; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.setAttribute("aria-hidden", "true");
    piece.style.setProperty("--x", `${Math.random() * 100}vw`);
    piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    piece.style.setProperty("--color", colors[index % colors.length]);
    piece.style.setProperty("--delay", `${Math.random() * 0.8}s`);
    piece.style.setProperty("--duration", `${2.5 + Math.random() * 2}s`);
    fragment.append(piece);
  }

  document.body.append(fragment);
  window.setTimeout(() => {
    document.querySelectorAll(".confetti-piece").forEach((piece) => piece.remove());
  }, 6000);
}
