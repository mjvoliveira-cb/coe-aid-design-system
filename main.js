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
