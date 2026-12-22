function setupCopy(control: HTMLElement) {
  const button = control.querySelector<HTMLButtonElement>("[data-copy-text]");
  const status = control.querySelector<HTMLElement>('[role="status"]');
  const fallback = control.querySelector("details");
  const text = button?.dataset.copyText;
  if (!button || !text || !status || !navigator.clipboard?.writeText) return;

  if (fallback) fallback.hidden = true;
  button.hidden = false;
  let reset: number | undefined;

  button.addEventListener("click", async () => {
    try {
      // Keep the clipboard call in the original click event, including on Safari.
      await navigator.clipboard.writeText(text);
      window.clearTimeout(reset);
      button.dataset.copied = "";
      status.className = "sr-only";
      status.textContent = control.dataset.clipboard + " copied";
      reset = window.setTimeout(() => {
        delete button.dataset.copied;
        status.textContent = "";
      }, 2000);
    } catch {
      window.clearTimeout(reset);
      delete button.dataset.copied;
      status.className = "block text-sm";
      status.textContent = "Copy failed. Select the text to copy it manually.";
      if (fallback) {
        fallback.hidden = false;
        fallback.open = true;
        button.hidden = true;
        fallback.querySelector("summary")?.focus();
      }
    }
  });
}

document.querySelectorAll<HTMLElement>("[data-clipboard]").forEach(setupCopy);
