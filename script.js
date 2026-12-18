
const background = document.getElementById("pixelBackground");

// Repeated pixel-style background message
for (let i = 0; i < 27; i++) {
  const text = document.createElement("div");
  text.className = "pixel-text";
  text.textContent = "I LOVE YOU SAHINA";
  background.appendChild(text);
}

// Create falling flower petals
const petals = document.getElementById("petals");

function createPetal() {
  const petal = document.createElement("div");
  petal.className = "petal-particle";

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = (5 + Math.random() * 6) + "s";
  petal.style.opacity = 0.5 + Math.random() * 0.5;

  petals.appendChild(petal);

  setTimeout(() => petal.remove(), 11000);
}

setInterval(createPetal, 350);

// Create sparkling stars
const stars = document.getElementById("stars");

for (let i = 0; i < 50; i++) {
  const star = document.createElement("div");
  star.className = "star";

  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 100 + "vh";
  star.style.animationDelay = Math.random() * 3 + "s";

  stars.appendChild(star);
}
