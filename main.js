const selector = document.querySelector("#theme");
const appearance = document.querySelector("#appearance");

selector.addEventListener("change", () => {
  document.documentElement.dataset.theme = selector.value;
});

appearance.addEventListener("change", () => {
  document.querySelectorAll("[data-mode]").forEach((element) => {
    element.dataset.mode = appearance.value;
  });
});

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const trigger = event.target.closest("[data-dialog-open]");
  if (!(trigger instanceof HTMLElement)) return;

  const dialogId = trigger.dataset.dialogOpen;
  if (!dialogId) {
    throw new Error("The dialog trigger is missing its target ID.");
  }

  const target = document.getElementById(dialogId);
  if (!(target instanceof HTMLDialogElement)) {
    throw new Error(`Dialog target "${dialogId}" was not found.`);
  }
  target.showModal();
});
