// フェード
const fadeElements = document.querySelectorAll(".fade");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
});
fadeElements.forEach(el => observer.observe(el));

//商品スクロール//
document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.aroma-track');
  const dots = document.querySelectorAll('.dot');
  const items = document.querySelectorAll('.aroma-item');
  let currentIndex = 0;

  // 丸クリックでスライド
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentIndex = index;
      const scrollX = items[index].offsetLeft - (track.offsetWidth - items[index].offsetWidth) / 2;
      track.scrollTo({ left: scrollX, behavior: 'smooth' });
      dots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });

  // スワイプ対応（スマホ）
  let startX = 0;
  track.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  });

  track.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) {
      if (diff < 0 && currentIndex < items.length - 1) currentIndex++;
      else if (diff > 0 && currentIndex > 0) currentIndex--;
      dots.forEach(d => d.classList.remove('active'));
      dots[currentIndex].classList.add('active');
      const scrollX = items[currentIndex].offsetLeft - (track.offsetWidth - items[currentIndex].offsetWidth) / 2;
      track.scrollTo({ left: scrollX, behavior: 'smooth' });
    }
  });
});
// 香り粒子アニメーション
document.addEventListener("DOMContentLoaded", () => {
  const particleCount = 40; // 粒子数（増やすと幻想的になる）
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("span");
    particle.classList.add("particle");
    document.body.appendChild(particle);

    // ランダム配置と動き
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.animationDuration = 8 + Math.random() * 6 + "s";
    particle.style.animationDelay = Math.random() * 5 + "s";
    particle.style.opacity = Math.random() * 0.6 + 0.3;
    particle.style.transform = `scale(${Math.random() * 0.6 + 0.5})`;
  }
});