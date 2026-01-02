const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
const text = "May God continue to grant our heart desires this incoming year";
const wishesEl = document.getElementById("wishes");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const pieces = [];
const colors = ["#ff0", "#f00", "#0f0", "#0ff", "#f0f"];

let index = 0;
setTimeout(()=>{
    const typing = setInterval(() => {
        wishesEl.textContent += text[index];
        index++;

        if (index === text.length) {
            clearInterval(typing);
        }
    }, 100);
}, 2500);

for (let i = 0; i < 150; i++) {
  pieces.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 6 + 4,
    speed: Math.random() * 3 + 1,
    color: colors[Math.floor(Math.random() * colors.length)]
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  pieces.forEach(p => {
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
    p.y += p.speed;

    if (p.y > canvas.height) {
      p.y = -10;
      p.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
