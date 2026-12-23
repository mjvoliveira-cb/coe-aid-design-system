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

document.querySelectorAll("[data-dialog-open]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const target = document.getElementById(trigger.dataset.dialogOpen);
    if (!(target instanceof HTMLDialogElement)) {
      throw new Error(`Dialog target "${trigger.dataset.dialogOpen}" was not found.`);
    }
    target.showModal();
  });
});
