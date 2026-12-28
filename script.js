
const giftButton = document.getElementById("giftButton");
const message = document.getElementById("message");
const tapText = document.getElementById("tapText");
const hint = document.querySelector(".hint");

// Create floating stars
const stars = document.getElementById("stars");

for (let i = 0; i < 65; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.textContent = Math.random() > 0.5 ? "✦" : "·";

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.fontSize = (5 + Math.random() * 12) + "px";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.animationDuration = (2 + Math.random() * 4) + "s";

  stars.appendChild(star);
}

// Open gift
giftButton.addEventListener("click", () => {
  if (giftButton.classList.contains("opened")) return;

  giftButton.classList.add("opened");

  tapText.textContent = "A little wish, just for you...";
  hint.textContent = "YOUR SURPRISE IS HERE ✨";

  setTimeout(() => {
    message.classList.remove("hidden");
    message.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 1000);
});

// New Year countdown
function updateCountdown() {
  const now = new Date();
  const target = new Date(2027, 0, 1, 0, 0, 0);

  let difference = Math.max(0, target - now);

  const days = Math.floor(difference / 86400000);
  difference %= 86400000;

  const hours = Math.floor(difference / 3600000);
  difference %= 3600000;

  const minutes = Math.floor(difference / 60000);
  difference %= 60000;

  const seconds = Math.floor(difference / 1000);

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
