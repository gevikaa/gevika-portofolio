// =========================================
// DARK LIGHT MODE
// =========================================

const themeToggle = document.getElementById("themeToggle");

const body = document.body;

// =========================================
// LOAD SAVED THEME
// =========================================

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  body.classList.add("light");

  themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

// =========================================
// TOGGLE THEME
// =========================================

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");

  // LIGHT MODE
  if (body.classList.contains("light")) {
    localStorage.setItem("theme", "light");

    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }

  // DARK MODE
  else {
    localStorage.setItem("theme", "dark");

    themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
});
