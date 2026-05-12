// =========================================
// CUSTOM CURSOR
// =========================================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";

  cursor.style.top = e.clientY + "px";
});

// =========================================
// CURSOR HOVER EFFECT
// =========================================

const hoverElements = document.querySelectorAll("a, button");

hoverElements.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1.8)";

    cursor.style.background = "rgba(139,92,246,.2)";
  });

  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1)";

    cursor.style.background = "transparent";
  });
});
