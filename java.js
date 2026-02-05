const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const gameArea = document.getElementById("gameArea");
const finalMessage = document.getElementById("finalMessage");
const reactionMessage = document.getElementById("reactionMessage");

let opacity = 1;
let noClicks = 0;
let fleeCount = 0; // compteur de fuites

const messages = [
  "Tu es sûre ? ",
  "Revois ta réponse",
  "Tu as encore le temps de changer ?",
  "Tu insistes dans ta bêtise",
  "Tu peux pas juste cliquer oui ?",
  "EKIE",
  "Bon C'EST FINI POUR TOI",
  "C’est bon, le bouton va disparaître 😭"
];

// --- BOUTON NON QUI FUIT (max 3 fois) ---
function moveNoButton() {
  if (fleeCount >= 3) return; // après 3 fuites, il ne bouge plus

  fleeCount++;

  const container = document.querySelector(".container");
  const rect = container.getBoundingClientRect();

  const randomX = Math.random() * (rect.width - 100) - (rect.width / 4);
  const randomY = Math.random() * (rect.height - 100) - (rect.height / 4);

  noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

noBtn.addEventListener("mouseover", moveNoButton);

// --- BOUTON NON : messages + disparition + bouton Oui qui grandit ---
noBtn.addEventListener("click", () => {
  noClicks++;

  reactionMessage.textContent = messages[Math.min(noClicks - 1, messages.length - 1)];

  yesBtn.style.transform = `scale(${1 + noClicks * 0.1})`;

  opacity -= 0.15;
  if (opacity <= 0) {
    noBtn.style.display = "none";
    reactionMessage.textContent = "Bon C'EST FINI POUR TOI, comme il faut tout faire de force ici";
  } else {
    noBtn.style.opacity = opacity;
  }
});

// --- BOUTON OUI : si clic direct, on ignore tout le reste ---
yesBtn.addEventListener("click", () => {

  if (noClicks === 0) {
    noBtn.style.display = "none";
  }

  reactionMessage.textContent = "";
  finalMessage.style.display = "none";
  gameArea.style.display = "block";
  gameArea.innerHTML = "";

  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 90 + "%";
    heart.style.animationDuration = (2 + Math.random() * 2) + "s";
    gameArea.appendChild(heart);
  }

  setTimeout(() => {
    gameArea.style.display = "none";
    finalMessage.textContent = "On est maintenant valentin j'arrive dans ton lit";
    finalMessage.style.display = "block";
  }, 3500);
});
