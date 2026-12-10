const canvas = document.getElementById('pulseCanvas');
const ctx = canvas.getContext('2d');
let width, height, time = 0;

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function draw() {
  ctx.fillStyle = 'rgba(10, 10, 12, 0.1)';
  ctx.fillRect(0, 0, width, height);
  
  let sensorValue = Math.sin(time * 2) * 50 + 100;
  
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, sensorValue + i * 40, 0, Math.PI * 2);
    ctx.strokeStyle = `hsl(${(time * 50 + i * 20) % 360}, 80%, 60%)`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  
  time += 0.03;
  requestAnimationFrame(draw);
}
draw();