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

  // Subtle slide-in reveals, progressively enhanced with accessible motion fallback.
  const sections = [...root.querySelectorAll(
    ".ep-who .ep-section-heading, .ep-audience-card, .ep-perspective-visual, .ep-perspective-copy, .ep-expertise .ep-section-heading, .ep-service, .ep-impact-inner, .ep-process .ep-section-heading, .ep-process-grid > div, .ep-tools-copy, .ep-tools-panel, .ep-insights .ep-section-heading, .ep-insight-card, .ep-faq-layout > div, .ep-bottom-layout > div"
  )];
  if (!reduce && "IntersectionObserver" in window && sections.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(({target, isIntersecting}) => {
        if (isIntersecting) {
          target.classList.add("ep-inview");
          revealObserver.unobserve(target);
        }
      });
    }, {rootMargin:"0px 0px -35px 0px", threshold:0.09});
    sections.forEach((section, index) => {
      section.classList.add("ep-reveal");
      if (section.matches(".ep-perspective-visual, .ep-tools-copy")) section.classList.add("ep-reveal-left");
      if (section.matches(".ep-perspective-copy, .ep-tools-panel")) section.classList.add("ep-reveal-right");
      section.style.setProperty("--ep-reveal-delay", (index % 3) * 55 + "ms");
      revealObserver.observe(section);
    });
    root.classList.add("ep-js-reveals");
  }

  // Keep the floating welcome greeting, but allow content to be read below it.
  const greeting = document.querySelector(".elite-contact-nudge");
  if (greeting) {
    let dismissedOnScroll = false;
    window.addEventListener("scroll", () => {
      if (!dismissedOnScroll && window.scrollY > 380) {
        dismissedOnScroll = true;
        greeting.classList.add("is-dismissed");
      }
    }, {passive:true});
  }
})();
