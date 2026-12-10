// Training Panel: one button per letter, 
// click 20-30 times while holding pose
import { addTrainingExample, classifier, saveTrainingData } from "./classifier.js";
import { getLatestLandmarks } from "./smoothing.js";

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const grid = document.getElementById("letterGrid");   // ← was "trainingPanel"

function buttonLabel(letter, count) {
  if (count === 0) return `${letter}`;
  if (count < 15) return `${letter} (${count})`;
  return `${letter} ✓`;
}

export function refreshButtonStates() {
  const counts = classifier.getClassExampleCount();
  letters.forEach(letter => {
    const btn = document.getElementById(`train-${letter}`);
    const count = counts[letter] || 0;
    btn.textContent = buttonLabel(letter, count);
    btn.classList.toggle("trained", count >= 15);
    btn.classList.toggle("partial", count > 0 && count < 15);
  });
}

letters.forEach(letter => {
  const btn = document.createElement("button");
  btn.id = `train-${letter}`;
  btn.className = "letter-tile";
  btn.textContent = letter;
  btn.onclick = () => {
    const landmarks = getLatestLandmarks();
    if (landmarks) {
      addTrainingExample(landmarks, letter);
      saveTrainingData();          // persist after every click
      refreshButtonStates();
    }
  };
  grid.appendChild(btn);   // grid layout
});

refreshButtonStates();