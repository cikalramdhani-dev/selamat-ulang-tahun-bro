// Silakan ubah nama dan ucapan hadiah di sini.
const surpriseSettings = {
  recipient: "orang tersayang",
  message: "Semoga hari-harimu dipenuhi hal-hal yang membuatmu tersenyum, orang-orang yang menyayangimu, dan mimpi-mimpi yang satu per satu menjadi nyata. Terima kasih sudah hadir dan membuat dunia terasa lebih hangat."
};

const openButton = document.querySelector("#open-surprise");
const closeButton = document.querySelector("#close-surprise");
const surpriseDialog = document.querySelector("#kejutan");
const menu = document.querySelector("#surprise-menu");
const menuTitle = document.querySelector("#menu-title");
const choiceButtons = Array.from(document.querySelectorAll("[data-surprise-option]"));
const details = Array.from(document.querySelectorAll("[data-detail]"));
const videoFrame = document.querySelector(".tiktok-video");
const nameInLetter = document.querySelector("#recipient-name");
const birthdayMessage = document.querySelector("#birthday-message");
const playfulResult = document.querySelector("#playful-result");
const petalLayer = document.querySelector("#petal-layer");
let lastChoice = choiceButtons[0];

nameInLetter.textContent = surpriseSettings.recipient;
birthdayMessage.textContent = surpriseSettings.message;

function makePetalConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  for (let index = 0; index < 18; index += 1) {
    const petal = document.createElement("span");
    const duration = 3.2 + Math.random() * 2.4;
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--duration", `${duration}s`);
    petal.style.setProperty("--drift", `${Math.round(Math.random() * 140 - 70)}px`);
    petal.style.animationDelay = `${Math.random() * 0.7}s`;
    petalLayer.append(petal);
    window.setTimeout(() => petal.remove(), (duration + 1) * 1000);
  }
}

function resetToMenu() {
  menu.hidden = false;
  menuTitle.setAttribute("tabindex", "-1");
  surpriseDialog.setAttribute("aria-labelledby", "menu-title");
  details.forEach((detail) => { detail.hidden = true; });
  playfulResult.hidden = true;
  playfulResult.textContent = "";
  videoFrame.src = "";
  surpriseDialog.querySelector(".surprise-dialog").scrollTop = 0;
}

function openSurprise() {
  resetToMenu();
  surpriseDialog.hidden = false;
  document.body.classList.add("modal-open");
  openButton.setAttribute("aria-expanded", "true");
  makePetalConfetti();
  closeButton.focus();
}

function closeSurprise() {
  if (surpriseDialog.hidden) return;
  surpriseDialog.hidden = true;
  document.body.classList.remove("modal-open");
  openButton.setAttribute("aria-expanded", "false");
  videoFrame.src = "";
  openButton.focus();
}

function showDetail(choice) {
  const selectedDetail = document.querySelector(`[data-detail="${choice}"]`);
  if (!selectedDetail) return;

  menu.hidden = true;
  details.forEach((detail) => { detail.hidden = detail !== selectedDetail; });
  surpriseDialog.setAttribute("aria-labelledby", `${choice}-title`);
  surpriseDialog.querySelector(".surprise-dialog").scrollTop = 0;
  lastChoice = choiceButtons.find((button) => button.dataset.surpriseOption === choice) || choiceButtons[0];

  if (choice === "gift") {
    videoFrame.src = videoFrame.dataset.src;
  }
  selectedDetail.querySelector("[data-back]").focus();
}

function returnToMenu() {
  videoFrame.src = "";
  details.forEach((detail) => { detail.hidden = true; });
  menu.hidden = false;
  surpriseDialog.setAttribute("aria-labelledby", "menu-title");
  surpriseDialog.querySelector(".surprise-dialog").scrollTop = 0;
  lastChoice.focus();
}

openButton.addEventListener("click", openSurprise);
closeButton.addEventListener("click", closeSurprise);
choiceButtons.forEach((button) => {
  button.addEventListener("click", () => showDetail(button.dataset.surpriseOption));
});
surpriseDialog.addEventListener("click", (event) => {
  if (event.target === surpriseDialog) closeSurprise();
  if (event.target.matches("[data-back]")) returnToMenu();
});
document.querySelectorAll("[data-reply]").forEach((button) => {
  button.addEventListener("click", () => {
    playfulResult.textContent = button.dataset.reply;
    playfulResult.hidden = false;
  });
});
document.addEventListener("keydown", (event) => {
  if (surpriseDialog.hidden) return;
  if (event.key === "Escape") {
    closeSurprise();
    return;
  }
  if (event.key === "Tab") {
    const focusable = Array.from(surpriseDialog.querySelectorAll("button:not([disabled]), iframe, [href], [tabindex]:not([tabindex='-1'])"))
      .filter((element) => element.getClientRects().length > 0);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
