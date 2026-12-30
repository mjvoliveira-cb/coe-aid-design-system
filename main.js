import tokenSource from "./tokens.css?raw";

const selector = document.querySelector("#theme");
const appearance = document.querySelector("#appearance");
const inventory = document.querySelector("#colour-token-inventory");

const colourNames = [...new Set(
  [...tokenSource.matchAll(/(--ds-[a-z0-9-]+)\s*:/g)]
    .map((match) => match[1]),
)].sort();

function renderColourInventory() {
  const styles = getComputedStyle(document.documentElement);
  inventory.replaceChildren();

  for (const [matches, label] of [
    [(name) => name.startsWith("--ds-role-"), "Semantic roles"],
    [(name) => name.startsWith("--ds-palette-"), "Palette primitives"],
    [(name) => !name.startsWith("--ds-role-") && !name.startsWith("--ds-palette-"), "Other colour tokens and aliases"],
  ]) {
    const heading = document.createElement("h4");
    heading.textContent = label;
    const grid = document.createElement("div");
    grid.className = "swatch-grid";
    for (const name of colourNames) {
      if (!matches(name)) continue;
      const value = styles.getPropertyValue(name).trim();
      if (!value || !CSS.supports("color", value)) continue;

      const item = document.createElement("div");
      item.className = "swatch";
      const colour = document.createElement("div");
      colour.className = "swatch-colour";
      colour.style.backgroundColor = `var(${name})`;
      colour.setAttribute("aria-hidden", "true");
      const token = document.createElement("code");
      token.textContent = name;
      const resolved = document.createElement("span");
      resolved.textContent = value;
      item.append(colour, token, resolved);
      grid.append(item);
    }
    inventory.append(heading, grid);
  }
}

selector.addEventListener("change", () => {
  document.documentElement.dataset.theme = selector.value;
  renderColourInventory();
});

appearance.addEventListener("change", () => {
  document.querySelectorAll("[data-mode]").forEach((element) => {
    element.dataset.mode = appearance.value;
  });
  renderColourInventory();
});

renderColourInventory();
