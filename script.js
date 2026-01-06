const video = document.getElementById('camera');
const overlay = document.getElementById('overlay');
const resultCard = document.querySelector('.result-card h2');
const shutter = document.getElementById('shutter');

// Start camera
navigator.mediaDevices.getUserMedia({ video: { facingMode:"environment" } })
  .then(stream => { video.srcObject = stream; })
  .catch(err => { console.error("Camera error:", err); });

// Fake detection for now (AppsGeyser won't run your YOLO API offline)
function drawBoundingBoxes(detections) {
  overlay.width = video.videoWidth;
  overlay.height = video.videoHeight;
  const ctx = overlay.getContext('2d');
  ctx.clearRect(0,0,overlay.width,overlay.height);

  if(detections.length === 0) { resultCard.textContent = "SAFE"; return; }
  resultCard.textContent = "CONTAMINATED";

  detections.forEach(det => {
    ctx.strokeStyle = 'red';
    ctx.lineWidth = 3;
    ctx.strokeRect(det.x, det.y, det.width, det.height);
    ctx.fillStyle = 'red';
    ctx.font = '16px Arial';
    ctx.fillText(det.label, det.x, det.y - 5);
  });
}

// Fake detection every 2 seconds (just demo)
setInterval(() => drawBoundingBoxes([]), 2000);

// Shutter button
shutter.addEventListener('click', () => drawBoundingBoxes([]));
