const header = document.querySelector<HTMLElement>(".profile-header");
const scrollTopButton = document.querySelector<HTMLButtonElement>(".scroll-top");

if (header) {
  const openBranch = () => header.querySelector<HTMLDetailsElement>(".nav-branch[open]");

  const dismiss = (event: Event) => {
    const branch = openBranch();
    if (!branch || !(event.target instanceof Element)) return;
    if (!branch.contains(event.target) || (event.type === "click" && event.target.closest("a"))) {
      branch.open = false;
    }
  };

  document.addEventListener("click", dismiss);
  document.addEventListener("focusin", dismiss);
  document.addEventListener("keydown", (event) => {
    const branch = openBranch();
    if (event.key === "Escape" && branch) {
      branch.open = false;
      branch.querySelector("summary")?.focus();
    }
  });
}

if (header && scrollTopButton) {
  // The mobile navigation spans two rows, and zoom can change their height.
  const measure = () => {
    document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
  };
  measure();
  new ResizeObserver(measure).observe(header);

  const onScroll = () => {
    header.toggleAttribute("data-scrolled", window.scrollY > 60);
    scrollTopButton.hidden = window.scrollY < 300;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pageshow", onScroll);

  scrollTopButton.addEventListener("click", () => {
    header.querySelector<HTMLElement>(".profile-brand")?.focus({ preventScroll: true });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  });
}
