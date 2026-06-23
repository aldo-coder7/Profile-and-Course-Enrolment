const stickyCta = document.querySelector("[data-sticky-cta]");
const hero = document.querySelector(".hero");

if (stickyCta && hero) {
  const toggleStickyCta = () => {
    const threshold = hero.offsetHeight * 0.62;
    stickyCta.classList.toggle("is-visible", window.scrollY > threshold);
  };

  toggleStickyCta();
  window.addEventListener("scroll", toggleStickyCta, { passive: true });
  window.addEventListener("resize", toggleStickyCta);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
