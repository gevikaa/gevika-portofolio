// =========================================
// PROJECT DATA
// =========================================

const projectData = [
  {
    title: "Website Manajemen Buku",

    image: "assets/images/project1.jpg",

    description:
      "Modern library management system built using Laravel with authentication, CRUD system, responsive dashboard, elegant UI, and optimized database architecture.",

    tech: ["Laravel", "PHP", "MySQL", "Bootstrap"],

    demo: "#",

    github: "#",
  },

  {
    title: "Sistem Pakar",

    image: "assets/images/project2.jpg",

    description:
      "AI-based expert system using rule-based logic and modern interface to solve real-world problem scenarios with intelligent recommendations.",

    tech: ["Python", "Experta", "AI", "Logic"],

    demo: "#",

    github: "#",
  },

  {
    title: "E-Commerce UMKM",

    image: "assets/images/project3.jpg",

    description:
      "Premium modern online store website with responsive shopping experience, elegant product showcase, and futuristic UI design.",

    tech: ["HTML", "CSS", "JavaScript"],

    demo: "#",

    github: "#",
  },
];

// =========================================
// ELEMENTS
// =========================================

const modal = document.getElementById("projectModal");

const modalImage = document.getElementById("modalImage");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById("modalDescription");

const modalTech = document.getElementById("modalTech");

const modalDemo = document.getElementById("modalDemo");

const modalGithub = document.getElementById("modalGithub");

const closeModal = document.getElementById("closeModal");

// =========================================
// OPEN BUTTONS
// =========================================

const openButtons = document.querySelectorAll(".open-modal");

// =========================================
// OPEN MODAL
// =========================================

openButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    const project = projectData[index];

    modalImage.src = project.image;

    modalTitle.innerText = project.title;

    modalDescription.innerText = project.description;

    modalDemo.href = project.demo;

    modalGithub.href = project.github;

    // CLEAR TECH
    modalTech.innerHTML = "";

    // ADD TECH
    project.tech.forEach((tech) => {
      const span = document.createElement("span");

      span.innerText = tech;

      modalTech.appendChild(span);
    });

    // SHOW MODAL
    modal.classList.add("active");

    document.body.classList.add("modal-open");
  });
});

// =========================================
// CLOSE MODAL
// =========================================

function closeProjectModal() {
  modal.classList.remove("active");

  document.body.classList.remove("modal-open");
}

// BUTTON CLOSE
closeModal.addEventListener("click", closeProjectModal);

// OVERLAY CLOSE
modal.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-overlay")) {
    closeProjectModal();
  }
});

// ESC CLOSE
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProjectModal();
  }
});
