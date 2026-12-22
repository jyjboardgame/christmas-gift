'use strict';
/* 크리스마스 선물 주세요! — 눈 내리는 배경(글씨 아래에서만 내림) */
(() => {
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── 눈 내리기: 화면 맨 뒤(카드·글씨 아래)에서만 내림 ──
  const cv = document.createElement('canvas');
  cv.id = 'snow'; cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, flakes = [], last = 0, running = true;
  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, Math.max(40, W * H / 9000)));
    flakes = Array.from({ length: n }, () => newFlake(true));
  }
  function newFlake(anywhere) {
    const r = 1.2 + Math.random() * 3.2;
    return { x: Math.random() * W, y: anywhere ? Math.random() * H : -10, r, vy: 18 + r * 9 + Math.random() * 10,
             sway: 10 + Math.random() * 24, ph: Math.random() * 6.28, sp: .4 + Math.random() * .8, a: .55 + Math.random() * .4 };
  }
  function draw(t) {
    if (!running) return;
    const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.vy * dt; f.ph += f.sp * dt;
      const x = f.x + Math.sin(f.ph) * f.sway;
      if (f.y > H + 8) Object.assign(f, newFlake(false));
      ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.283);
      ctx.fillStyle = `rgba(255,255,255,${f.a})`; ctx.fill();
      ctx.lineWidth = .6; ctx.strokeStyle = 'rgba(120,150,180,.28)'; ctx.stroke();
    }
    requestAnimationFrame(draw);
  }
  resize(); addEventListener('resize', resize);
  if (reduce) { running = false; draw(0); }      // 움직임 줄이기 설정이면 멈춘 눈만
  else requestAnimationFrame(draw);
  document.addEventListener('visibilitychange', () => {
    if (reduce) return;
    running = document.visibilityState === 'visible';
    if (running) { last = performance.now(); requestAnimationFrame(draw); }
  });

})();
