// Page 1: Passcode screen
// Demo passcode: 1234. Change this value to set another code.
const correctCode = "1234";
let enteredCode = "";

const boxes = document.querySelectorAll("#passcodeBoxes span");
const statusMessage = document.getElementById("statusMessage");
const keypad = document.querySelector(".keypad");

function updatePasscodeDisplay() {
  boxes.forEach((box, index) => {
    box.style.opacity = index < enteredCode.length ? "1" : "0.42";
  });
}

function clearPasscode() {
  enteredCode = "";
  updatePasscodeDisplay();
  statusMessage.textContent = "";
}

function enterDigit(digit) {
  if (enteredCode.length >= 4) return;

  enteredCode += digit;
  updatePasscodeDisplay();

  if (enteredCode.length === 4) {
    if (enteredCode === correctCode) {
      statusMessage.textContent = "Unlocked! 💗";
      statusMessage.style.color = "#a92c65";
      // The next page will be connected here after Page 2 is approved.
    } else {
      statusMessage.textContent = "Try again";
      window.setTimeout(clearPasscode, 650);
    }
  }
}

keypad.addEventListener("click", (event) => {
  const numberButton = event.target.closest("[data-number]");
  const clearButton = event.target.closest('[data-action="clear"]');

  if (numberButton) {
    enterDigit(numberButton.dataset.number);
  } else if (clearButton) {
    clearPasscode();
  }
});

// Decorative confetti, generated with CSS elements.
const confettiContainer = document.getElementById("confetti");
const confettiColors = [
  "#e81c83",
  "#ffd32e",
  "#6e39b5",
  "#22b9b2",
  "#f04c9a",
  "#ffffff"
];

for (let index = 0; index < 85; index += 1) {
  const piece = document.createElement("i");
  piece.className = "confetti-piece";
  piece.style.left = `${Math.random() * 100}%`;
  piece.style.top = `${Math.random() * 48}%`;
  piece.style.background = confettiColors[index % confettiColors.length];
  piece.style.transform = `rotate(${Math.random() * 180}deg)`;
  piece.style.width = `${3 + Math.random() * 4}px`;
  piece.style.height = `${5 + Math.random() * 8}px`;
  confettiContainer.appendChild(piece);
}
