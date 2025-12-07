// TYPEWRITER
const typewriterElement = document.getElementById("typewriter");
const typewriterText =
  "This page is a love letter made entirely for you. Please read it slowly.";

let typeIndex = 0;
function runTypewriter() {
  if (!typewriterElement) return;
  if (typeIndex <= typewriterText.length) {
    typewriterElement.textContent = typewriterText.slice(0, typeIndex);
    typeIndex += 1;
    setTimeout(runTypewriter, 45);
  }
}
runTypewriter();

// SCROLL FROM HERO BUTTON
const startJourneyBtn = document.getElementById("startJourneyBtn");
if (startJourneyBtn) {
  startJourneyBtn.addEventListener("click", () => {
    const nextSection = document.getElementById("reasons");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// REVEAL ON SCROLL
const revealElements = document.querySelectorAll(".reveal-on-scroll");
const revealOnScroll = (entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("section-visible");
    }
  });
};

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(revealOnScroll, {
    threshold: 0.18,
  });
  revealElements.forEach((el) => observer.observe(el));
} else {
  // fallback for very old browsers
  revealElements.forEach((el) => el.classList.add("section-visible"));
}

// LETTERS OPEN/CLOSE
const letterHeaders = document.querySelectorAll(".letter-header");
letterHeaders.forEach((btn) => {
  btn.addEventListener("click", () => {
    const letter = btn.closest(".letter");
    if (!letter) return;
    letter.classList.toggle("open");
  });
});

// WISHES
const wishes = [
  "I wish your heart finds more peace this year than the last one.",
  "I wish you wake up feeling safe, loved, and respected every single day.",
  "I wish every risk you take brings you closer to the life you dream about.",
  "I wish you more laughter, more soft evenings, more sunrises you feel proud of.",
  "I wish you gentle healing from every hurt you never told anyone about.",
  "I wish you keep meeting people who see your worth and never ask you to shrink.",
  "I wish all the love you give comes back to you in bigger and kinder ways.",
  "I wish we keep writing this story together for a very, very long time.",
];

let wishIndex = 0;
const wishText = document.getElementById("wishText");
const nextWishBtn = document.getElementById("nextWishBtn");

if (nextWishBtn && wishText) {
  nextWishBtn.addEventListener("click", () => {
    wishText.classList.add("fade-out");
    setTimeout(() => {
      wishText.textContent = wishes[wishIndex];
      wishIndex = (wishIndex + 1) % wishes.length;
      wishText.classList.remove("fade-out");
    }, 180);
  });
}

// Simple fade effect using class
const styleElement = document.createElement("style");
styleElement.textContent = `
  #wishText.fade-out {
    opacity: 0;
    transition: opacity 0.18s ease;
  }
  #wishText {
    opacity: 1;
    transition: opacity 0.18s ease;
  }
`;
document.head.appendChild(styleElement);

// HUG BUTTON (PRESS AND HOLD)
const hugBtn = document.getElementById("hugBtn");
const hugMessage = document.getElementById("hugMessage");
let hugTimeout;

if (hugBtn && hugMessage) {
  const startHug = () => {
    hugMessage.textContent = "Stay here a moment. I am holding you close.";
    hugBtn.style.boxShadow = "0 4px 16px rgba(255, 152, 203, 0.9)";
    hugTimeout = setTimeout(() => {
      hugMessage.textContent =
        "You are not alone. Even on the days you feel it, you are still held in my heart.";
    }, 1200);
  };

  const endHug = () => {
    clearTimeout(hugTimeout);
    hugBtn.style.boxShadow = "0 10px 26px rgba(255, 164, 206, 0.6)";
  };

  hugBtn.addEventListener("mousedown", startHug);
  hugBtn.addEventListener("touchstart", startHug);
  hugBtn.addEventListener("mouseup", endHug);
  hugBtn.addEventListener("mouseleave", endHug);
  hugBtn.addEventListener("touchend", endHug);
}

// FLOATING HEARTS
const heartsContainer = document.getElementById("floatingHearts");

function createHeart() {
  if (!heartsContainer) return;

  const heart = document.createElement("span");
  heart.textContent = "❤";

  const size = Math.random() * 14 + 10; // 10px to 24px
  const left = Math.random() * 100;
  const duration = Math.random() * 6 + 6; // 6s to 12s

  heart.style.fontSize = size + "px";
  heart.style.left = left + "vw";
  heart.style.color =
    Math.random() > 0.5 ? "#ff9fd7" : Math.random() > 0.5 ? "#ffc5de" : "#ffd27b";
  heart.style.animationDuration = duration + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000 + 500);
}

setInterval(createHeart, 900);

// CONFETTI
const confettiBtn = document.getElementById("confettiBtn");

function createConfetti() {
  const piece = document.createElement("div");
  piece.className = "confetti-piece";

  const left = Math.random() * 100;
  const delay = Math.random() * 0.6;
  const duration = Math.random() * 3 + 3; // 3s to 6s

  piece.style.left = left + "vw";
  piece.style.animationDuration = duration + "s";
  piece.style.animationDelay = delay + "s";

  const colors = ["#ff9fd7", "#ffd27b", "#c5a4ff", "#98f6ff", "#ffb3c6"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  piece.style.background = color;

  document.body.appendChild(piece);

  setTimeout(() => {
    piece.remove();
  }, (duration + delay) * 1000 + 500);
}

function startConfettiBurst() {
  for (let i = 0; i < 120; i += 1) {
    setTimeout(createConfetti, i * 10);
  }
}

if (confettiBtn) {
  confettiBtn.addEventListener("click", startConfettiBurst);
}

// MUSIC
const playSongBtn = document.getElementById("playSongBtn");
const birthdaySong = document.getElementById("birthdaySong");
let songPlaying = false;

if (playSongBtn && birthdaySong) {
  playSongBtn.addEventListener("click", () => {
    if (!songPlaying) {
      birthdaySong
        .play()
        .then(() => {
          songPlaying = true;
          playSongBtn.textContent = "Pause the song 🎶";
        })
        .catch(() => {
          alert(
            "Your browser blocked the audio. Try tapping again after interacting with the page."
          );
        });
    } else {
      birthdaySong.pause();
      songPlaying = false;
      playSongBtn.textContent = "Play a song for you 🎶";
    }
  });
}
