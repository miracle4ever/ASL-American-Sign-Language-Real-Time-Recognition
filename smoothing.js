// Smoothing or debounce so a held pose doesn't spam letters
import { classify } from './classifier.js';
import { isListening, commitLetter  } from './accessibility.js';

const HOLD_FRAMES = 15;     // 0.5 at 30 fps
let history = [];
let lastCommittedLetter = null;
let latestLandmarks = null;

export function getLatestLandmarks() {
    return latestLandmarks;
}

export async function onLandmarksDetected(landmarks) {

    latestLandmarks = landmarks;
    const prediction = await classify(landmarks);

    history.push(prediction);
    if (history.length > HOLD_FRAMES) history.shift();

    const stable = history.every(p => p === prediction) && prediction !== null;
    document.getElementById("currentLetter").textContent = prediction ?? "-";

    if (stable && isListening && prediction !== lastCommittedLetter) {
        commitLetter(prediction);
        lastCommittedLetter = prediction;
    }
    if (!stable) lastCommittedLetter = null; //allow the same letter again after a break

}