
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".ux-tabs").forEach((tabGroup) => {
    const buttons = [...tabGroup.querySelectorAll("button")];
    const panes = [
      ...tabGroup.parentElement.querySelectorAll(".about-tab-content > .ux-pane"),
    ];

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        buttons.forEach((item, i) => {
          const active = i === index;

          item.classList.toggle("on", active);
          item.setAttribute("aria-selected", String(active));
        });

        panes.forEach((pane, i) => {
          const active = i === index;

          pane.classList.toggle("on", active);
          pane.hidden = !active;
        });
      });
    });
  });
});
