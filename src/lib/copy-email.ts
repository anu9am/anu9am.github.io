const copyButton = document.querySelector<HTMLButtonElement>("[data-copy-email]");
const copyStatus = document.querySelector<HTMLElement>("[data-copy-status]");
const email = copyButton?.dataset.copyEmail;

if (copyButton && copyStatus && email && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  let reset: number | undefined;

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      window.clearTimeout(reset);
      copyButton.dataset.copied = "";
      copyStatus.classList.add("sr-only");
      copyStatus.textContent = "Email address copied";
      reset = window.setTimeout(() => {
        delete copyButton.dataset.copied;
        copyStatus.textContent = "";
      }, 2000);
    } catch {
      window.clearTimeout(reset);
      delete copyButton.dataset.copied;
      copyStatus.classList.remove("sr-only");
      copyStatus.textContent = "Copy failed. Select the email address to copy it manually.";
    }
  });
}
