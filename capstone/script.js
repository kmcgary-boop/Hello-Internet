"use strict";
// Progressive enhancement: the full archive remains readable without JavaScript.
const panel = document.querySelector("#filter-panel");
if (panel) {
  const buttons = [...panel.querySelectorAll("button[data-filter]")];
  const cards = [...document.querySelectorAll(".house-card")];
  const status = document.querySelector("#filter-status");
  panel.hidden = false;
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      let count = 0;
      cards.forEach(card => {
        const matches = selected === "all" || card.dataset.region === selected;
        card.hidden = !matches;
        if (matches) count++;
      });
      buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      status.textContent = "Showing " + count + " of " + cards.length + " houses.";
    });
  });
}
