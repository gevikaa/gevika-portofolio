/* =========================================
   PREMIUM SCROLL REVEAL
========================================= */

const reveals = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right, .reveal-zoom, .reveal-rotate",
);

function revealElements() {
  const windowHeight = window.innerHeight;

  reveals.forEach((element) => {
    const revealTop = element.getBoundingClientRect().top;

    const revealPoint = 100;

    if (revealTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealElements);

window.addEventListener("load", revealElements);
