// =========================================
// TYPING EFFECT
// =========================================

const typing = document.querySelector(".typing");

const words = ["Web Developer", "Laravel Developer", "Informatics Student"];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  // TYPING
  if (!deleting) {
    typing.textContent = currentWord.substring(0, charIndex++);

    if (charIndex > currentWord.length) {
      deleting = true;

      setTimeout(typeEffect, 1500);

      return;
    }
  }

  // DELETING
  else {
    typing.textContent = currentWord.substring(0, charIndex--);

    if (charIndex < 0) {
      deleting = false;

      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();
