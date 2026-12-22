const runs = document.querySelectorAll<HTMLElement>("[data-robot-run]");

for (const run of runs) {
  const player = run.querySelector("video")!;
  const links = Array.from(run.querySelectorAll<HTMLAnchorElement>("[data-seek]"));
  let current: HTMLAnchorElement | undefined;

  player.addEventListener("play", () => {
    for (const other of runs) {
      if (other !== run) other.querySelector("video")?.pause();
    }
  });

  player.addEventListener("timeupdate", () => {
    const active = links.filter((link) => Number(link.dataset.seek) <= player.currentTime).pop();
    if (active === current) return;
    current?.removeAttribute("aria-current");
    current = active;
    current?.setAttribute("aria-current", "time");
  });

  for (const link of links) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || player.error) return;
      event.preventDefault();
      player.currentTime = Number(link.dataset.seek);
      // Native controls remain available if the browser blocks playback.
      player.play().catch(() => player.focus({ preventScroll: true }));
      if (
        player.getBoundingClientRect().top < (document.querySelector("header")?.offsetHeight ?? 0)
      ) {
        player.scrollIntoView({ block: "center" });
      }
    });
  }
}
