# ASL-American-Sign-Language-Real-Time-Recognition

A browser-based real-time American Sign Language (ASL) recognition application that tracks hand landmarks via webcam, classifies signs dynamically using client-side machine learning, and converts spelled words into spoken audio.

## Demo Video
Demonstration/Tutorial Video: [ASL Real-Time Recognition Demo](https://youtu.be/YOUR_VIDEO_ID](https://youtu.be/rCr9QU9G3rw))

## Key Features
- **Live Landmark Tracking:** Uses **MediaPipe** (`landmarks.js`) to extract 21 3D hand landmarks per video frame (~30 FPS) and normalizes coordinates into flat feature vectors.
- **In-Browser KNN Training (`classifier.js` & `training.js`):** Users record 15–30 live hand samples per letter tile to train a **TensorFlow.js KNN Classifier** directly in the browser—no backend server or pre-recorded dataset required.
- **Frame Smoothing & Debouncing (`smoothing.js`):** Stabilizes per-frame predictions across consecutive frames to eliminate jitter and prevent duplicate letters from flooding the word buffer.
- **Word-Building & Text-to-Speech Controls (`app.js` & `accessibility.js`):**
  - **Start:** Begins live gesture recognition and locks confirmed hand shapes into the active word display.
  - **Delete:** Removes the last letter to fix recognition mistakes.
  - **Restart:** Clears the current word buffer to start fresh.
  - **Done:** Finalizes the word and speaks it aloud via the browser's Text-to-Speech engine.

## How to Run Program
This project uses ES6 modules and webcam permission, thus it is better to serve the directory over a local HTTP server rather than opening index.html directly.
  1. Open a terminal inside the SignLanguageRecognizer folder
  2. Start a local Python server:
     python -m http.server 8000
     (WINDOWS) py -m http.server 8000
  3. Open a brower and navigate to http://localhost:8000
  4. Allow webcam permission, click any letter tile 15-30 times while holding a specific ASL hand shape steady, and click Start to begin spelling words. (There is also an Instructions section on the upper right corner. 

## Project Structure
```text
SignLanguageRecognizer/
├── index.html               # Main UI layout, visual ASL alphabet guide, and control panel
├── style.css                # Responsive styling and visual tile layout
├── app.js                   # Main application loop, UI state management, and speech synthesis
├── landmarks.js             # MediaPipe hand landmark extraction and coordinate normalization
├── classifier.js            # TensorFlow.js KNN model creation, inference, and dataset serialization
├── training.js              # Interactive tile-based sample collection (15–30 samples/letter)
├── smoothing.js             # Multi-frame prediction stabilization and word-buffer debouncing
├── accessibility.js         # Accessibility enhancements and audio/visual feedback helpers
├── asl-alphabet-chart.png   # Visual ASL reference chart
├── /docs                    # System architecture flowcharts and v1/v2 UI wireframes
└── /media                   # Screen recording demonstration
