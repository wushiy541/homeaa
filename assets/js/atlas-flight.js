(() => {
  const flock = document.querySelector(".atlas-flock");
  const birds = [...flock.children];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let pendingFrame = 0;

  function updateFlight() {
    pendingFrame = 0;
    const progress = Math.min(1, Math.max(0, window.scrollY / 240));
    flock.style.setProperty("--flight-progress", progress);

    birds.forEach((bird, index) => {
      const phase = progress * 6 * Math.PI + index;
      bird.style.setProperty("--wing-stretch", 0.78 + 0.22 * Math.cos(phase));
    });
  }

  function queueFlight() {
    if (!reducedMotion.matches && !pendingFrame) {
      pendingFrame = window.requestAnimationFrame(updateFlight);
    }
  }

  window.addEventListener("scroll", queueFlight, { passive: true });
  reducedMotion.addEventListener("change", queueFlight);
  queueFlight();
})();
