import { normalizeLandmarks } from './landmarks.js';

// tf/knn loaded globally via <script> CDN tags
export const classifier = knnClassifier.create();

// call this when the user clicks "Add Example: A" during training mode
export function addTrainingExample(landmarks, label) {
    const features = normalizeLandmarks(landmarks);
    const tensor = tf.tensor1d(features);
    classifier.addExample(tensor, label);
    tensor.dispose();
}


//call this every frame during inference
export async function classify(landmarks) {
  if (classifier.getNumClasses() === 0) return null;
  const tensor = tf.tensor1d(normalizeLandmarks(landmarks));
  const result = await classifier.predictClass(tensor, 5);
  tensor.dispose();
  console.log("prediction:", result.label, "confidence:", result.confidences[result.label]);
  return result.label; // temporarily no threshold at all
}

export function saveTrainingData() {
  const dataset = classifier.getClassifierDataset();
  const serialized = {};
  Object.keys(dataset).forEach(label => {
    const data = dataset[label].dataSync();
    serialized[label] = { data: Array.from(data), shape: dataset[label].shape };
  });
  localStorage.setItem("aslTrainingData", JSON.stringify(serialized));
}

export function loadTrainingData() {
  const saved = localStorage.getItem("aslTrainingData");
  if (!saved) return;
  const serialized = JSON.parse(saved);
  const dataset = {};
  Object.keys(serialized).forEach(label => {
    dataset[label] = tf.tensor(serialized[label].data, serialized[label].shape);
  });
  classifier.setClassifierDataset(dataset);
}