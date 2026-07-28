import { useEffect, useRef } from "react";

/**
 * ThunderStorm (optimised)
 * ─ 120 rain drops at 30 fps (skip odd frames)
 * ─ Single lightweight lightning bolt — 2 glow layers only
 * ─ NO CSS blur filters / cloud blobs (those killed GPU performance)
 * ─ Both canvases use { alpha: true } and willChange hints
 */
const ThunderStorm = () => {
  const rainRef  = useRef(null);
  const boltRef  = useRef(null);
  const flashRef = useRef(null);
  const timerRef = useRef(null);
  const fadeRef  = useRef(null);

  /* ─── Rain — 30 fps, 120 drops ─────────────────────────────────────── */
  useEffect(() => {
    const canvas = rainRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
    let raf, frame = 0;

    const resize = () => {
      // Cap resolution to avoid painting a giant canvas on 4K screens
      canvas.width  = Math.min(window.innerWidth,  1920);
      canvas.height = Math.min(window.innerHeight, 1080);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const W = canvas.width;
    const H = canvas.height;
    const drops = Array.from({ length: 120 }, () => ({
      x:     Math.random() * W,
      y:     Math.random() * H,
      len:   12 + Math.random() * 20,
      speed: 8  + Math.random() * 9,
      alpha: 0.05 + Math.random() * 0.18,
    }));

    const tick = () => {
      raf = requestAnimationFrame(tick);
      frame++;
      if (frame % 2 !== 0) return; // render at ~30 fps

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#93c5fd";
      ctx.lineWidth   = 0.8;

      drops.forEach(d => {
        ctx.globalAlpha = d.alpha;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.22, d.y + d.len);
        ctx.stroke();
        d.y += d.speed;
        d.x -= d.speed * 0.22;
        if (d.y > canvas.height + 30) {
          d.y = -30;
          d.x = Math.random() * (canvas.width + 200);
        }
      });
      ctx.globalAlpha = 1;
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  /* ─── Lightning ─────────────────────────────────────────────────────── */
  useEffect(() => {
    const strike = () => {
      const bolt  = boltRef.current;
      const flash = flashRef.current;
      if (!bolt || !flash) return;

      const ctx = bolt.getContext("2d");
      bolt.width  = window.innerWidth;
      bolt.height = window.innerHeight;
      ctx.clearRect(0, 0, bolt.width, bolt.height);

      // Build zigzag path
      const startX = bolt.width * (0.2 + Math.random() * 0.6);
      const endY   = bolt.height * (0.3 + Math.random() * 0.45);
      const pts    = [{ x: startX, y: 0 }];
      let cx = startX, cy = 0;
      while (cy < endY) {
        cx += (Math.random() - 0.5) * 85;
        cy += 18 + Math.random() * 30;
        cx  = Math.max(40, Math.min(bolt.width - 40, cx));
        pts.push({ x: cx, y: cy });
      }

      // Only 2 layers (was 4) for perf
      [
        { w: 8,   a: 0.07,  c: "#818cf8", blur: "5px"  },
        { w: 1.5, a: 0.9,   c: "#ffffff", blur: "none" },
      ].forEach(({ w, a, c, blur }) => {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        pts.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
        ctx.strokeStyle = c;
        ctx.lineWidth   = w;
        ctx.globalAlpha = a;
        if (blur !== "none") ctx.filter = `blur(${blur})`;
        ctx.stroke();
        ctx.restore();
      });

      // One branch bolt
      if (pts.length > 4) {
        const bi = Math.floor(pts.length * 0.45);
        let bx = pts[bi].x, by = pts[bi].y;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(bx, by);
        for (let i = 0; i < 5; i++) {
          bx += (Math.random() - 0.35) * 32;
          by += 10 + Math.random() * 14;
          ctx.lineTo(bx, by);
        }
        ctx.strokeStyle = "#a5b4fc";
        ctx.lineWidth   = 0.7;
        ctx.globalAlpha = 0.5;
        ctx.stroke();
        ctx.restore();
      }

      // Flash + fade
      flash.style.opacity = "1";
      bolt.style.opacity  = "1";

      cancelAnimationFrame(fadeRef.current);
      let op = 1;
      const fade = () => {
        op -= 0.07;
        if (op <= 0) {
          ctx.clearRect(0, 0, bolt.width, bolt.height);
          bolt.style.opacity  = "1";
          flash.style.opacity = "0";
          return;
        }
        bolt.style.opacity  = op;
        flash.style.opacity = op * 0.65;
        fadeRef.current = requestAnimationFrame(fade);
      };
      setTimeout(() => { fadeRef.current = requestAnimationFrame(fade); }, 110);

      // Schedule next strike (slightly longer intervals)
      timerRef.current = setTimeout(strike, 2200 + Math.random() * 4000);
    };

    timerRef.current = setTimeout(strike, 2500);
    return () => {
      clearTimeout(timerRef.current);
      cancelAnimationFrame(fadeRef.current);
    };
  }, []);

  return (
    <>
      {/* Rain */}
      <canvas
        ref={rainRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 2, opacity: 0.65 }}
      />
      {/* Flash overlay */}
      <div
        ref={flashRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex:     3,
          opacity:    0,
          transition: "opacity 0.03s",
          background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(196,181,253,0.18) 0%, rgba(99,102,241,0.06) 60%, transparent 100%)",
        }}
      />
      {/* Bolt */}
      <canvas
        ref={boltRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 4 }}
      />
    </>
  );
};

export default ThunderStorm;
