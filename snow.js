function createSnow() {
  const snow = document.createElement("div");
  snow.classList.add("snow");

  // kích thước ngẫu nhiên
  const size = Math.random() * 5 + 2;
  snow.style.width = size + "px";
  snow.style.height = size + "px";

  // vị trí ngang ngẫu nhiên
  snow.style.left = Math.random() * window.innerWidth + "px";

  // tốc độ rơi ngẫu nhiên
  const duration = Math.random() * 5 + 3;
  snow.style.animation = `fall ${duration}s linear`;

  document.body.appendChild(snow);

  // xóa tuyết sau khi rơi xong
  setTimeout(() => {
    snow.remove();
  }, duration * 1000);
}

// tạo tuyết liên tục
setInterval(createSnow, 100);
