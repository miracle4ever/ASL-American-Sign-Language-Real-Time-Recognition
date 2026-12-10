export let isListening = false;
export let wordBuffer = "";

export function startListening() {
  isListening = true;
  wordBuffer = "";
  render()
}

export function stopListening() {
  isListening = false;
  render();
  const utter = new SpeechSynthesisUtterance(wordBuffer);
  speechSynthesis.speak(utter);
}

export function commitLetter(letter) {
  wordBuffer += letter;
  render();
}

export function render() {
  document.getElementById("wordDisplay").textContent = wordBuffer || "(listening...)";
}

export function playWord() {
  const utter = new SpeechSynthesisUtterance(wordBuffer);
  speechSynthesis.speak(utter);
}

export function deleteLastLetter() {
  wordBuffer = wordBuffer.slice(0, -1);
  render();
}

export function restartWord() {
  wordBuffer = "";
  render();
}