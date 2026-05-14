document.addEventListener("DOMContentLoaded", () => {
  const water = $("#water");
  const boot = document.getElementById("boot");
  const countText = document.getElementById("count");

  let splashCount = 0;
  let rippleReady = false;

  // jQuery Ripple 적용
  try {
    water.ripples({
      resolution: 420,
      dropRadius: 20,
      perturbance: 0.025,
      interactive: true
    });

    rippleReady = true;
  } catch (error) {
    console.log("ripples failed, fallback mode");
  }

  // 장화 마우스 따라오기
  window.addEventListener("mousemove", (e) => {
    boot.style.left = `${e.clientX}px`;
    boot.style.top = `${e.clientY}px`;
  });

  // 물방울 생성 함수
  function createSplashDrops(x, y) {
    for (let i = 0; i < 12; i++) {
      const drop = document.createElement("span");
      drop.className = "drop";

      const angle = Math.random() * Math.PI * 2;
      const distance = 40 + Math.random() * 90;

      const moveX = Math.cos(angle) * distance;
      const moveY = Math.sin(angle) * distance;

      drop.style.left = `${x}px`;
      drop.style.top = `${y}px`;
      drop.style.setProperty("--x", `${moveX}px`);
      drop.style.setProperty("--y", `${moveY}px`);

      document.body.appendChild(drop);

      setTimeout(() => {
        drop.remove();
      }, 800);
    }
  }

  // 클릭하면 장화로 물튀김
  window.addEventListener("click", (e) => {
    const x = e.clientX;
    const y = e.clientY;

    splashCount++;
    countText.textContent = splashCount;

    if (rippleReady) {
      water.ripples("drop", x, y, 30, 0.05);
    }

    createSplashDrops(x, y);

    boot.classList.add("stomp");
    setTimeout(() => {
      boot.classList.remove("stomp");
    }, 140);
  });

  // 자동 잔물결
  setInterval(() => {
    if (!rippleReady) return;

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    water.ripples("drop", x, y, 12, 0.015);
  }, 1500);
});