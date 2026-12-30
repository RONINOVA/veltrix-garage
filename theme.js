(() => {
  const button = document.querySelector("#theme"),
    canvas = document.querySelector("canvas"),
    ctx = canvas.getContext("2d");
  let day = false;
  try {
    day = localStorage.vTheme === "day";
  } catch {}
  document.body.classList.toggle("day", day);
  button.onclick = () => {
    function flip() {
      day = !day;
      document.body.classList.toggle("day", day);
      try {
        localStorage.vTheme = day ? "day" : "night";
      } catch {}
    }
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return flip();
    const w = innerWidth,
      h = innerHeight,
      R = Math.hypot(w, h),
      scale = Math.min(2, devicePixelRatio),
      rect = button.getBoundingClientRect(),
      x0 = rect.x + rect.width / 2,
      y0 = rect.y + rect.height / 2;
    canvas.width = w * scale;
    canvas.height = h * scale;
    ctx.scale(scale, scale);
    canvas.hidden = false;
    canvas.style.zIndex = 10;
    canvas.style.opacity = 1;
    button.disabled = true;
    const paths = [],
      rand = Math.random;
    function root(x, y, angle, length, width, birth, depth) {
      const count = Math.ceil(length / 4),
        step = length / count,
        phase = rand() * 6.28,
        speed = (1.7 + rand() * 0.6) / R;
      let drift = 0,
        next = 0.11 + rand() * 0.12;
      for (let i = 0; i < count; i++) {
        const t = i / count,
          r = width * (1 - t) ** 1.25 * (1 + 0.09 * Math.sin(t * 23 + phase)),
          time = birth + t * length * speed;
        drift = 0.91 * drift + (rand() - 0.5) * 0.095;
        let a =
          angle +
          Math.sin(phase + t * 13) * 0.22 +
          Math.sin(t * 31) * 0.09 +
          drift;
        let X = x + Math.cos(a) * step,
          Y = y + Math.sin(a) * step;
        paths.push({ x, y, X, Y, r, time, depth });
        x = X;
        y = Y;
        if (x < -40 || y < -40 || x > w + 40 || y > h + 40) break;
        if (depth && t > next && r > 0.65) {
          root(
            x,
            y,
            a + (rand() < 0.5 ? -1 : 1) * (0.35 + rand() * 0.86),
            length * (0.22 + 0.24 * rand()),
            r * (0.27 + 0.31 * rand()),
            time + 0.02,
            depth - 1,
          );
          next += 0.12 + rand() * 0.15;
        }
      }
    }
    for (let i = 0; i < 7; i++)
      root(
        x0,
        y0,
        1.52 + i * 0.275,
        R * 1.18,
        Math.min(18, R * 0.012),
        rand() * 0.13,
        3,
      );
    paths.sort((a, b) => a.time - b.time);
    ctx.lineCap = "round";
    ctx.strokeStyle = ctx.fillStyle = day ? "#07080a" : "#fff";
    const start = performance.now();
    let cursor = 0,
      done = false;
    function frame(now) {
      let t = (now - start) / 1000;
      if (!done) {
        while (cursor < paths.length && paths[cursor].time < t) {
          const p = paths[cursor++];
          ctx.lineWidth = Math.max(0.45, p.r * 2);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.X, p.Y);
          ctx.stroke();
        }
        if (t > 1.35) {
          ctx.beginPath();
          for (let i = 0; i < cursor; i += 3) {
            const p = paths[i];
            if (p.depth < 2) continue;
            const r =
              R *
              0.75 *
              Math.max(0, (t - 1.35 - p.time * 0.55) / 1.8) ** 3 *
              (0.7 + 0.3 * Math.sin(p.time * 12));
            if (r > 1) {
              ctx.moveTo(p.x + r, p.y);
              ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
            }
          }
          ctx.fill();
        }
        if (t >= 3.45) {
          ctx.fillRect(0, 0, w, h);
          flip();
          done = true;
        }
      }
      canvas.style.opacity = Math.min(1, (4.12 - t) / 0.67);
      if (t < 4.12) requestAnimationFrame(frame);
      else {
        canvas.hidden = true;
        button.disabled = false;
      }
    }
    requestAnimationFrame(frame);
  };
  window.addEventListener("pageshow", () => {
    try {
      day = localStorage.vTheme === "day";
      document.body.classList.toggle("day", day);
    } catch {}
  });
})();
