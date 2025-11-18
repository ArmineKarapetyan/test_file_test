// MOBILE NAV
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });
}

// YEAR IN FOOTER
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// BUBBLE GENERATOR
const bubblesContainer = document.getElementById("bubbles");

if (bubblesContainer) {
  const bubbleCount = 10; // fewer, bigger bubbles

for (let i = 0; i < bubbleCount; i++) {
  const bubble = document.createElement("div");
  bubble.classList.add("bubble");

  // larger, varied sizes
  const size = Math.random() * 140 + 80; // 80–220px
  bubble.style.width = size + "px";
  bubble.style.height = size + "px";

  // random horizontal position
  bubble.style.left = Math.random() * 100 + "vw";

  // slight horizontal skew variation
  const skew = (Math.random() - 0.5) * 12; // -6 to 6 deg
  bubble.style.transform = `rotate(${skew}deg)`;

  // slower, varied float durations
  const duration = 18 + Math.random() * 10; // 18–28s
  const delay = Math.random() * 20; // staggered starts
  bubble.style.animationDuration = duration + "s";
  bubble.style.animationDelay = -delay + "s";

  // subtle random opacity
  bubble.style.opacity = 0.7 + Math.random() * 0.2;

  bubblesContainer.appendChild(bubble);
}
}
