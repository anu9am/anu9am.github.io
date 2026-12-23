const header = document.querySelector<HTMLElement>(".profile-header");
const scrollTopButton = document.querySelector<HTMLButtonElement>(".scroll-top");

if (header) {
  const openBranch = () => header.querySelector<HTMLDetailsElement>(".nav-branch[open]");

  const mobile = matchMedia("(max-width: 54rem)");
  const menu = header.querySelector<HTMLDetailsElement>(".mobile-menu")!;
  const toggle = menu.querySelector("summary")!;
  const sections = header.querySelector<HTMLElement>(".profile-sections")!;
  let switchTimer: number | undefined;
  let closeTimer: number | undefined;
  let hovered: HTMLDetailsElement | undefined;

  const cancelHover = () => {
    window.clearTimeout(switchTimer);
    window.clearTimeout(closeTimer);
  };
  const closeMenu = () => {
    cancelHover();
    hovered = undefined;
    menu.open = false;
    openBranch()?.removeAttribute("open");
  };
  menu.addEventListener("toggle", () => {
    if (mobile.matches && !menu.open) closeMenu();
  });
  mobile.addEventListener("change", closeMenu);

  for (const branch of header.querySelectorAll<HTMLDetailsElement>(".nav-branch")) {
    branch.addEventListener("pointerenter", (event) => {
      if (mobile.matches || event.pointerType !== "mouse") return;
      cancelHover();
      if (branch.open || header.querySelector(".nav-links a:focus-visible")) return;
      const activate = () => {
        branch.open = true;
        hovered = branch;
      };
      // Cross neighbouring labels on the way into a wide panel without switching it.
      if (openBranch()) switchTimer = window.setTimeout(activate, 240);
      else activate();
    });

    branch.addEventListener("pointerleave", (event) => {
      if (mobile.matches || event.pointerType !== "mouse") return;
      cancelHover();
      closeTimer = window.setTimeout(() => {
        const active = openBranch();
        if (active && !active.querySelector(":focus-visible")) active.open = false;
        hovered = undefined;
      }, 300);
    });

    branch.querySelector("summary")?.addEventListener("click", (event) => {
      cancelHover();
      // A first mouse click after hovering should leave the menu open.
      if (event.detail > 0 && hovered === branch && branch.open) event.preventDefault();
      hovered = undefined;
    });
  }

  const dismiss = (event: Event) => {
    const branch = openBranch();
    if (!(event.target instanceof Element) || toggle.contains(event.target)) return;
    const followedLink = event.type === "click" && event.target.closest("a");
    if (mobile.matches) {
      // Native grouped details switch sections after activation. Closing on focus
      // would move the next summary between pointerdown and click.
      if (!sections.contains(event.target) || followedLink) closeMenu();
      return;
    }
    if (!branch) return;
    if (!branch.contains(event.target) || followedLink) {
      cancelHover();
      hovered = undefined;
      branch.open = false;
    }
  };

  document.addEventListener("click", dismiss);
  document.addEventListener("focusin", dismiss);
  document.addEventListener("keydown", (event) => {
    const branch = openBranch();
    if (event.key !== "Escape") return;
    if (menu.open) {
      closeMenu();
      toggle.focus();
    } else if (branch) {
      closeMenu();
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
