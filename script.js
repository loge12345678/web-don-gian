// Khởi tạo canvas cho hiệu ứng hoa rơi
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Mảng lưu các bông hoa rơi
let petals = [];

// Class cho mỗi bông hoa
class Petal {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height - canvas.height;
    this.size = Math.random() * 15 + 10;
    this.speedY = Math.random() * 2 + 1;
    this.speedX = Math.random() * 2 - 1;
    this.angle = Math.random() * Math.PI * 2;
    this.rotation = Math.random() * 0.1;
    this.opacity = Math.random() * 0.5 + 0.5;
    this.color = this.randomColor();
  }

  randomColor() {
    const colors = ["#ff69b4", "#ff1493", "#ffb6c1", "#ffc0cb", "#ff6b9d"];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.angle += this.rotation;

    // Nếu hoa rơi ra ngoài, reset vị trí
    if (this.y > canvas.height || this.x < -50 || this.x > canvas.width + 50) {
      this.x = Math.random() * canvas.width;
      this.y = -50;
    }
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    // Vẽ bông hoa hình tròn
    ctx.beginPath();
    ctx.arc(0, 0, this.size, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

// Tạo các bông hoa ban đầu
function initPetals(count = 30) {
  petals = [];
  for (let i = 0; i < count; i++) {
    petals.push(new Petal());
  }
}

// Vẽ hoạt ảnh
function animate() {
  // Xóa canvas với độ mờ
  ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Cập nhật và vẽ các bông hoa
  petals.forEach((petal) => {
    petal.update();
    petal.draw();
  });

  requestAnimationFrame(animate);
}

// Xử lý resize cửa sổ
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Bắt đầu hoạt ảnh
const isMobile = window.innerWidth <= 768;
const petalCount = isMobile ? 15 : 30;
initPetals(petalCount);
animate();

// Xử lý sự kiện nhấn nút "Bất ngờ"
function showSurprise() {
  const surpriseBox = document.getElementById("surprise");
  const btn = document.querySelector(".surprise-btn");

  if (surpriseBox.classList.contains("hidden")) {
    surpriseBox.classList.remove("hidden");
    btn.textContent = "Ẩn điều bất ngờ";
  } else {
    surpriseBox.classList.add("hidden");
    btn.textContent = "Nhấn vào đây để có bất ngợi! 🎁";
  }

  // Tạo bóng bay khi nhấn
  if (!surpriseBox.classList.contains("hidden")) {
    createConfetti();
  }
}

// Tạo hiệu ứng confetti (pháo nổ)
function createConfetti() {
  const confetti = [];

  for (let i = 0; i < 50; i++) {
    confetti.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      velocityX: (Math.random() - 0.5) * 8,
      velocityY: (Math.random() - 0.5) * 8 - 2,
      size: Math.random() * 6 + 2,
      color: ["#ff69b4", "#ffd700", "#87ceeb", "#98d8c8", "#ffa07a"][
        Math.floor(Math.random() * 5)
      ],
      life: 1,
    });
  }

  function animateConfetti() {
    confetti.forEach((c, index) => {
      c.x += c.velocityX;
      c.y += c.velocityY;
      c.velocityY += 0.1; // Trọng lực
      c.life -= 0.02;

      if (c.life <= 0) {
        confetti.splice(index, 1);
      }

      ctx.save();
      ctx.globalAlpha = c.life;
      ctx.fillStyle = c.color;
      ctx.fillRect(c.x, c.y, c.size, c.size);
      ctx.restore();
    });

    if (confetti.length > 0) {
      requestAnimationFrame(animateConfetti);
    }
  }

  animateConfetti();
}

// Hiệu ứng click trên các mục chúc
document.querySelectorAll(".wish-item").forEach((item) => {
  item.addEventListener("click", function () {
    const emoji = this.querySelector(".emoji");
    emoji.style.animation = "none";
    setTimeout(() => {
      emoji.style.animation = "rotate 0.6s ease-out";
    }, 10);
  });
});

// Thêm hiệu ứng cho các bông hoa
document.querySelectorAll(".flower").forEach((flower) => {
  flower.addEventListener("click", function () {
    createConfetti();
  });
});

// Thêm hiệu ứng cho các bông hoa nổi trong phần bất ngờ
document.querySelectorAll(".floating-flower").forEach((flower) => {
  flower.addEventListener("click", function () {
    createConfetti();
  });
});
