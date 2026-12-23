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
  const tools = header.querySelector<HTMLElement>(".profile-tools")!;
  const arrangeControls = () => {
    // Match keyboard order to the visible position of the theme switch.
    if (mobile.matches) menu.before(tools);
    else sections.after(tools);
  };
  arrangeControls();
  mobile.addEventListener("change", () => {
    closeMenu();
    arrangeControls();
  });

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

  // Only homepage anchors have a location within this document. Detail pages
  // receive their current page directly from the server.
  const destinations = Array.from(
    header.querySelectorAll<HTMLAnchorElement>(".nav-links a[href*='#']"),
  )
    .filter((link) => location.pathname === "/" && link.pathname === location.pathname)
    .flatMap((link) => {
      const section = document.getElementById(link.hash.slice(1));
      return section?.matches("[data-home-section], footer") ? [{ link, section }] : [];
    });
  let current: HTMLAnchorElement | undefined;
  const highlightSection = () => {
    if (!destinations.length) return;
    const boundary = header.offsetHeight + Math.min(120, innerHeight * 0.2);
    let closest = -Infinity;
    let active: HTMLAnchorElement | undefined;
    for (const { section, link } of destinations) {
      const top = section.getBoundingClientRect().top;
      const atEnd =
        section.id === "contact" &&
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      if (atEnd || (top <= boundary && top > closest)) {
        active = link;
        closest = top;
      }
    }
    if (active === current) return;
    current?.removeAttribute("aria-current");
    current = active;
    current?.setAttribute("aria-current", "location");
  };
  const onScroll = () => {
    highlightSection();
    header.toggleAttribute("data-scrolled", window.scrollY > 60);
    scrollTopButton.hidden = window.scrollY < 300;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pageshow", onScroll);
  window.addEventListener("resize", highlightSection);

  scrollTopButton.addEventListener("click", () => {
    header.querySelector<HTMLElement>(".profile-brand")?.focus({ preventScroll: true });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  });
}
