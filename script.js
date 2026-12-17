/* Keyboard Navigation Demo
   - Roving tabindex for toolbars & tabs
   - Menubar left/right arrow navigation
   - Grid arrow-key traversal (Left/Right/Up/Down, Enter)
   - Listbox up/down + typeahead
   - Modal focus trap + Escape to close
   - "/" shortcut to focus search
*/

/* helpers */
const $ = (s, ctx = document) => ctx.querySelector(s);

const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

const live = $("#live");

/* -----------------------
   Roving tabindex utility
   Elements container should have data-roving attribute.
   Left/Right handles horizontal arrangements; Up/Down for vertical lists.
   ----------------------- */
function initRoving(container, options = {}) {
  const itemSelector =
    options.item || 'button, [role="tab"], [role="menuitem"]';
  const items = Array.from(container.querySelectorAll(itemSelector));
  if (!items.length) return;

  const moveFocus = (previousIndex, nextIndex) => {
    if (previousIndex >= 0) {
      items[previousIndex].tabIndex = -1;
    }

    items[nextIndex].tabIndex = 0;
    items[nextIndex].focus();
  };

  // Set the initial tabindex: first item focusable.
  items.forEach((item, index) => {
    item.tabIndex = index === 0 ? 0 : -1;
  });

  container.addEventListener("keydown", (event) => {
    const current = document.activeElement;
    const index = items.indexOf(current);
    if (index === -1) return;

    let nextIndex = null;
    const isHorizontal = options.axis !== "vertical";

    if (
      isHorizontal &&
      (event.key === "ArrowLeft" || event.key === "ArrowRight")
    ) {
      event.preventDefault();
      nextIndex =
        event.key === "ArrowRight"
          ? (index + 1) % items.length
          : (index - 1 + items.length) % items.length;
    } else if (
      !isHorizontal &&
      (event.key === "ArrowDown" || event.key === "ArrowUp")
    ) {
      event.preventDefault();
      nextIndex =
        event.key === "ArrowDown"
          ? (index + 1) % items.length
          : (index - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      event.preventDefault();
      nextIndex = 0;
    } else if (event.key === "End") {
      event.preventDefault();
      nextIndex = items.length - 1;
    }

    if (nextIndex !== null) {
      moveFocus(index, nextIndex);
    }

    if (event.key === "Enter" || event.key === " ") {
      const pressed = current.getAttribute("aria-pressed");
      if (pressed !== null) {
        current.setAttribute(
          "aria-pressed",
          pressed === "true" ? "false" : "true",
        );
      }
    }
  });
}

c;
