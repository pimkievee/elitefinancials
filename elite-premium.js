/* Elit Global Partners homepage — progressive enhancement only. */
(() => {
  "use strict";
  const root = document.querySelector(".elite-premium-home");
  if (!root) return;
  const counts = [...root.querySelectorAll("[data-ep-count]")];
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;
  const display = (el, n) => Math.round(n).toLocaleString("en-CA") + (el.dataset.epSuffix || "");
  const animate = el => {
    if (el.dataset.started === "yes") return;
    el.dataset.started = "yes";
    const target = Number(el.dataset.epCount);
    if (!Number.isFinite(target) || target < 0 || reduce) {
      el.textContent = display(el, target);
      return;
    }
    const start = performance.now();
    const duration = 1400;
    const tick = now => {
      const t = Math.max(0, Math.min(1, (now - start) / duration));
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = display(el, target * ease);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      }
    }, {threshold: .45});
    counts.forEach(el => observer.observe(el));
  } else {
    counts.forEach(animate);
  }
  const faq = root.querySelectorAll(".ep-questions details");
  faq.forEach(item => item.addEventListener("toggle", () => {
    if (item.open) faq.forEach(other => { if (other !== item) other.open = false; });
  }));
})();
