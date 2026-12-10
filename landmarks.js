// Raw coordinates
export function normalizeLandmarks(landmarks) {
    const wrist = landmarks[0];

    //translate so wrist is origin
    const translated = landmarks.map( p => ({
        x: p.x - wrist.x,
        y: p.y - wrist.y,
        z: p.z - wrist.z,
    }));

    //scale by distance from wrist to middle finger  
    //MCP (landmark 9) as a size reference
    const ref = translated[9];
    const scale = Math.sqrt(ref.x ** 2 + ref.y ** 2 + ref.z ** 2) || 1;
    return translated.flatMap(p => [p.x / scale, p.y / scale, p.z / scale]);
}

// Added engineered features
export function extraFeatures(landmarks) {
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  const tips = [4, 8, 12, 16, 20]; // thumb, index, middle, ring, pinky tips
  const feats = [];
  for (let i = 0; i < tips.length; i++) {
    for (let j = i + 1; j < tips.length; j++) {
      feats.push(dist(landmarks[tips[i]], landmarks[tips[j]]));
    }
  }
  return feats; // 10 extra distances, scale-dependent
}