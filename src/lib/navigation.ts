const header = document.querySelector<HTMLElement>(".profile-header");
const scrollTopButton = document.querySelector<HTMLButtonElement>(".scroll-top");

if (header) {
  const openBranch = () => header.querySelector<HTMLDetailsElement>(".nav-branch[open]");

  const mobile = matchMedia("(max-width: 54rem)");
  const toggle = header.querySelector<HTMLButtonElement>(".menu-toggle")!;
  const sections = header.querySelector<HTMLElement>(".profile-sections")!;
  const setMenu = (expanded: boolean) => {
    toggle.setAttribute("aria-expanded", String(expanded));
    if (!expanded) openBranch()?.removeAttribute("open");
  };
  toggle.hidden = false;
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  mobile.addEventListener("change", () => setMenu(false));

  // Only a mouse should open a menu before the user activates its summary.
  for (const branch of header.querySelectorAll<HTMLDetailsElement>(".nav-branch")) {
    let closeTimer: number | undefined;
    let openedOnHover = false;

    branch.addEventListener("pointerenter", (event) => {
      if (mobile.matches || event.pointerType !== "mouse") return;
      window.clearTimeout(closeTimer);
      if (branch.open || header.querySelector(".nav-links a:focus-visible")) return;
      branch.open = true;
      openedOnHover = true;
    });

    branch.addEventListener("pointerleave", (event) => {
      if (mobile.matches || event.pointerType !== "mouse") return;
      // Allow diagonal movement from the label into the wider dropdown.
      closeTimer = window.setTimeout(() => {
        if (!branch.querySelector(":focus-visible")) branch.open = false;
      }, 180);
    });

    branch.querySelector("summary")?.addEventListener("click", (event) => {
      // A first mouse click after hovering should leave the menu open.
      if (event.detail > 0 && openedOnHover && branch.open) event.preventDefault();
      openedOnHover = false;
    });
  }

  const dismiss = (event: Event) => {
    const branch = openBranch();
    if (!(event.target instanceof Element) || toggle.contains(event.target)) return;
    if (
      mobile.matches &&
      (!sections.contains(event.target) || (event.type === "click" && event.target.closest("a")))
    ) {
      setMenu(false);
      return;
    }
    if (!branch) return;
    if (!branch.contains(event.target) || (event.type === "click" && event.target.closest("a"))) {
      branch.open = false;
    }
  };

  document.addEventListener("click", dismiss);
  document.addEventListener("focusin", dismiss);
  document.addEventListener("keydown", (event) => {
    const branch = openBranch();
    if (event.key !== "Escape") return;
    if (toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    } else if (branch) {
      branch.open = false;
      branch.querySelector("summary")?.focus();
    }
  });
}

if (header && scrollTopButton) {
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
