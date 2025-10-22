const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// --- CORAZONES FLOTANTES VISIBLES ---
class Heart {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 18 + 12; // tamaño más grande
    this.alpha = Math.random() * 0.5 + 0.5;
    this.speedX = Math.random() * 0.4 - 0.2;
    this.speedY = Math.random() * 0.4 - 0.2;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = Math.random() * 0.02 - 0.01;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.beginPath();

    const s = this.size / 2;
    ctx.moveTo(0, s);
    ctx.bezierCurveTo(s, s, s, -s / 3, 0, -s);
    ctx.bezierCurveTo(-s, -s / 3, -s, s, 0, s);

    ctx.fillStyle = `rgba(255, 0, 0, ${this.alpha})`;
    ctx.shadowBlur = 20;
    ctx.shadowColor = "rgba(255, 0, 0, 0.9)";
    ctx.fill();
    ctx.restore();
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;

    // reaparece si sale del borde
    if (this.x < -50) this.x = canvas.width + 50;
    if (this.x > canvas.width + 50) this.x = -50;
    if (this.y < -50) this.y = canvas.height + 50;
    if (this.y > canvas.height + 50) this.y = -50;
  }
}

const hearts = Array.from({ length: 60 }, () => new Heart());

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let h of hearts) {
    h.update();
    h.draw();
  }
  requestAnimationFrame(animate);
}
animate();
