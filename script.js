"use strict";

const titleElement = document.querySelector(".title");
const buttonsContainer = document.querySelector(".buttons");
const yesButton = document.querySelector(".btn--yes");
const noButton = document.querySelector(".btn--no");
const catImg = document.querySelector(".cat-img");

const MAX_IMAGES = 5;

let play = true;
let noCount = 0;

yesButton.addEventListener("click", handleYesClick);

noButton.addEventListener("click", function () {
  if (play) {
    noCount++;
    const imageIndex = Math.min(noCount, MAX_IMAGES);
    changeImage(imageIndex);
    resizeYesButton();
    updateNoButtonText();
    shakeScreen();

    if (noCount === MAX_IMAGES) {
      play = false;
      noButton.style.opacity = "0.4";
      noButton.style.cursor = "not-allowed";
      noButton.style.transform = "scale(0.85)";
    }
  }
});

function handleYesClick() {
  titleElement.innerHTML = "Yayyy!! 🎉💖";
  titleElement.style.animation = "none";
  titleElement.style.color = "#e91e8c";
  titleElement.style.transition = "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)";
  titleElement.style.transform = "scale(1.1)";

  buttonsContainer.classList.add("hidden");
  changeImage("yes");
  burstHearts();

  catImg.style.animation = "none";
  catImg.style.transition = "transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s ease";
  catImg.style.transform = "scale(1.08) rotate(5deg)";
  catImg.style.boxShadow = "0 0 0 10px rgba(255,100,180,0.35), 0 8px 40px rgba(245,54,153,0.5)";
}

function resizeYesButton() {
  const computedStyle = window.getComputedStyle(yesButton);
  const fontSize = parseFloat(computedStyle.getPropertyValue("font-size"));
  yesButton.style.fontSize = `${fontSize * 1.6}px`;

  yesButton.style.animation = "none";
  setTimeout(() => {
    yesButton.style.animation = "glowGreen 3s ease-in-out infinite";
  }, 10);
}

function generateMessage(noCount) {
  const messages = [
    "No 💔",
    "Are you sure? 🥺",
    "Pookie please 😢",
    "Don't do this to me 😭",
    "You're breaking my heart 💔",
    "I'm gonna cry... 😿",
  ];
  return messages[Math.min(noCount, messages.length - 1)];
}

function changeImage(image) {
  catImg.style.opacity = "0";
  catImg.style.transform = "scale(0.92)";

  setTimeout(() => {
    catImg.src = `img/cat-${image}.jpg`;
    catImg.style.opacity = "1";
    catImg.style.transform = "scale(1)";
  }, 260);
}

function updateNoButtonText() {
  noButton.innerHTML = generateMessage(noCount);
  noButton.style.animation = "none";
  setTimeout(() => {
    noButton.style.animation = "shakeBtn 0.4s ease";
  }, 10);
}

function shakeScreen() {
  document.body.style.animation = "none";
  setTimeout(() => {
    document.body.style.animation = "screenShake 0.4s ease";
  }, 10);
}

function burstHearts() {
  const emojis = ["💖", "💗", "🌸", "💝", "✨", "💕"];
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.cssText = `
      position: fixed;
      font-size: ${1.2 + Math.random() * 1.8}rem;
      left: ${Math.random() * 100}vw;
      top: ${50 + Math.random() * 30}vh;
      pointer-events: none;
      z-index: 999;
      animation: burstUp ${1.2 + Math.random() * 1.2}s ease forwards;
      animation-delay: ${Math.random() * 0.4}s;
    `;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }
}