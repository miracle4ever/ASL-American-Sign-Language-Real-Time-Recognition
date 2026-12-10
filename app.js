// Loads the hand landmarker and run detection

import { HandLandmarker, FilesetResolver } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs";
import { onLandmarksDetected } from "./smoothing.js";
import { normalizeLandmarks } from "./landmarks.js";
import { startListening, stopListening, deleteLastLetter, restartWord } from "./accessibility.js";
import { refreshButtonStates } from "./training.js";
import { loadTrainingData } from "./classifier.js";
import './training.js';

let handLandmarkerInstance, video, canvasCtx;

async function setup() {
    loadTrainingData();
    refreshButtonStates();
    const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
    );
    handLandmarkerInstance = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
            modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",    
        },
        runningMode: "VIDEO",
        numHands: 1,
    });

    video = document.getElementById("webcam")
    const stream = await navigator.mediaDevices.getUserMedia({ video: true});
    video.srcObject = stream;
    await video.play();

    canvasCtx = document.getElementById("overlay").getContext("2d");
    requestAnimationFrame(detectLoop);
}

function detectLoop() {
    const results = handLandmarkerInstance.detectForVideo(video, performance.now());
    canvasCtx.clearRect(0, 0, 640, 480);
    canvasCtx.drawImage(video, 0, 0, 640, 480);

    if (results.landmarks.length > 0) {
        drawLandmarks(results.landmarks[0]);
        onLandmarksDetected(results.landmarks[0]);
    }

    requestAnimationFrame(detectLoop);
}

function drawLandmarks(landmarks) {
    canvasCtx.fillStyle = "red";
    for (const p of landmarks) {
        canvasCtx.beginPath();
        canvasCtx.arc(p.x * 640, p.y * 480, 3, 0, 2 * Math.PI);
        canvasCtx.fill();
    }
}

document.getElementById("startBtn").onclick = startListening;
document.getElementById("stopBtn").onclick = stopListening;
document.getElementById("deleteBtn").onclick = deleteLastLetter;
document.getElementById("restartBtn").onclick = restartWord;
document.getElementById("howToBtn").onclick = () => document.getElementById("howToModal").classList.remove("hidden");
document.getElementById("closeHowTo").onclick = () => document.getElementById("howToModal").classList.add("hidden");
document.getElementById("doneBtn").onclick = stopListening; // reuses your existing speak-on-finish logic

setup().catch(err => console.error("setup() failed:", err));