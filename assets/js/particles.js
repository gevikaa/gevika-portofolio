// =========================================
// PARTICLE GENERATOR
// =========================================

const particles = document.getElementById("particles");

// =========================================
// CREATE PARTICLES
// =========================================

for (let i = 0; i < 80; i++) {
  const particle = document.createElement("span");

  particle.classList.add("particle");

  // RANDOM SIZE
  const sizes = ["small", "medium", "large"];

  const randomSize = sizes[Math.floor(Math.random() * sizes.length)];

  particle.classList.add(randomSize);

  // RANDOM POSITION
  particle.style.left = Math.random() * 100 + "%";

  particle.style.top = Math.random() * 100 + "%";

  // RANDOM DURATION
  particle.style.animationDuration = Math.random() * 10 + 5 + "s";

  // RANDOM DELAY
  particle.style.animationDelay = Math.random() * 5 + "s";

  // RANDOM OPACITY
  particle.style.opacity = Math.random();

  particles.appendChild(particle);
}

// =========================================
// CREATE ORBS
// =========================================

const orbPurple = document.createElement("div");

orbPurple.classList.add("orb", "orb-purple");

particles.appendChild(orbPurple);

const orbPink = document.createElement("div");

orbPink.classList.add("orb", "orb-pink");

particles.appendChild(orbPink);

const orbBlue = document.createElement("div");

orbBlue.classList.add("orb", "orb-blue");

particles.appendChild(orbBlue);

// =========================================
// CREATE TRAILS
// =========================================

for (let i = 0; i < 6; i++) {
  const trail = document.createElement("div");

  trail.classList.add("trail");

  trail.style.top = Math.random() * 100 + "%";

  trail.style.animationDelay = Math.random() * 8 + "s";

  particles.appendChild(trail);
}
