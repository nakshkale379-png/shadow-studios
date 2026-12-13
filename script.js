const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();



/* SHADOW STUDIOS — INTRO TIMING */
(() => {
  const intro = document.getElementById("shadow-intro");
  if (!intro) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const finishIntro = () => {
    intro.remove();
    document.body.classList.remove("intro-active");
  };

  if (reducedMotion) {
    finishIntro();
    return;
  }

  window.setTimeout(finishIntro, 2000);
})();


/* SHADOW STUDIOS — INTERNAL SCROLL REVEAL */
(() => {
  const sections = document.querySelectorAll("main .section");
  if (!sections.length) return;

  const reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) return;

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("motion-visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -6% 0px"
  });

  document.body.classList.add("motion-ready");
  sections.forEach(section => observer.observe(section));
})();
