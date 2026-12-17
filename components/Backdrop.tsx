"use client";
import { useEffect, useRef } from "react";

/**
 * Lekkie, animowane tło: faliste „jedwabne” wstęgi i miękkie poświaty.
 * Renderowane w niskiej rozdzielczości (skalowane CSS-em + blur), ~30 kl./s,
 * wstrzymywane gdy karta jest ukryta, statyczne przy prefers-reduced-motion.
 */
export function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SCALE = 0.4;
    let w = 0, h = 0, raf = 0, last = 0, t0 = performance.now();
    let rgb = "158,18,48", alt = "255,255,255", glow = "170,28,60", light = false;

    const readTheme = () => {
      light = document.documentElement.dataset.theme === "light";
      rgb = light ? "135,12,38" : "165,20,52";
      alt = light ? "255,255,255" : "196,200,210"; // srebrne smugi
      glow = light ? "255,255,255" : "175,28,62";
    };
    const resize = () => {
      w = cv.width = Math.ceil(innerWidth * SCALE);
      h = cv.height = Math.ceil(innerHeight * SCALE);
    };

    const ribbons = Array.from({ length: 7 }, (_, i) => ({
      y: 0.08 + i * 0.14,
      amp: 0.08 + (i % 3) * 0.04,
      freq: 1.1 + i * 0.3,
      speed: 0.00016 + i * 0.00004, // ~2,7x szybciej niż w wersji 2
      phase: i * 1.7,
      thick: 0.045 + (i % 2) * 0.05,
    }));
    const orbs = Array.from({ length: 4 }, (_, i) => ({ x: 0.15 + i * 0.23, y: 0.3 + (i % 2) * 0.4, r: 0.32 + i * 0.06, s: 0.00013 + i * 0.00005, p: i * 2.1 }));
    // iskry: małe, jasne punkty unoszące się w górę
    const sparks = Array.from({ length: 28 }, (_, i) => ({ x: (i * 0.618) % 1, y: (i * 0.377) % 1, v: 0.00004 + (i % 5) * 0.000018, r: 2.5 + (i % 4) * 1.5, p: i }));

    const draw = (now: number) => {
      const t = now - t0;
      ctx.clearRect(0, 0, w, h);

      for (const o of orbs) {
        const x = (o.x + Math.sin(t * o.s + o.p) * 0.12) * w;
        const y = (o.y + Math.cos(t * o.s * 1.3 + o.p) * 0.1) * h;
        const r = o.r * Math.max(w, h);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${glow},${light ? 0.5 : 0.2})`);
        g.addColorStop(1, `rgba(${glow},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // pulsowanie całości (oddech) — wstęgi „żyją” w rytmie ok. 4 s
      const pulse = 0.82 + 0.18 * Math.sin(t * 0.0016);
      for (let ri = 0; ri < ribbons.length; ri++) {
        const r = ribbons[ri];
        const sheen = ri % 3 === 2; // dark: co trzecia wstęga srebrna
        // light: głównie grafit i biały połysk, wiśnia tylko jako jedna wstęga-akcent
        const col = light ? (ri === 3 ? rgb : ri % 2 === 0 ? "62,64,74" : alt) : sheen ? alt : rgb;
        const mul = light ? (ri === 3 ? 1 : ri % 2 === 0 ? 0.7 : 1.2) : sheen ? 0.55 : 1;
        const top: number[] = [], bot: number[] = [];
        const steps = 36;
        for (let k = 0; k <= steps; k++) {
          const u = k / steps;
          const y = (r.y + Math.sin(u * r.freq * 6.28 + t * r.speed * 6 + r.phase) * r.amp * (0.85 + 0.3 * Math.sin(t * 0.0009 + r.phase)) + Math.sin(u * 3 + t * r.speed * 3) * 0.02) * h;
          const th = (r.thick + Math.sin(u * 5 + r.phase + t * r.speed * 4) * r.thick * 0.6) * h;
          top.push(y); bot.push(y + Math.max(th, 1));
        }
        ctx.beginPath();
        for (let k = 0; k <= steps; k++) ctx.lineTo((k / steps) * w, top[k]);
        for (let k = steps; k >= 0; k--) ctx.lineTo((k / steps) * w, bot[k]);
        ctx.closePath();
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, `rgba(${col},0)`);
        g.addColorStop(0.35, `rgba(${col},${(light ? 0.6 : 0.5) * pulse * mul})`);
        g.addColorStop(0.7, `rgba(${col},${(light ? 0.3 : 0.26) * pulse * mul})`);
        g.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = g;
        ctx.fill();
      }

      for (const sp of sparks) {
        const y = ((sp.y - t * sp.v) % 1 + 1) % 1;
        const x = sp.x + Math.sin(t * 0.0012 + sp.p) * 0.015;
        const a = (0.25 + 0.35 * Math.sin(t * 0.003 + sp.p)) * (light ? 0.8 : 1);
        ctx.fillStyle = light ? `rgba(${rgb},${a * 0.7})` : `rgba(214,160,172,${a})`;
        ctx.beginPath();
        ctx.arc(x * w, y * h, sp.r, 0, 6.283);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 28) return;
      last = now;
      draw(now);
    };

    readTheme(); resize();
    draw(performance.now());
    if (!reduce) raf = requestAnimationFrame(loop);

    const mo = new MutationObserver(() => { readTheme(); if (reduce) draw(performance.now()); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const onResize = () => { resize(); draw(performance.now()); };
    addEventListener("resize", onResize);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(raf); mo.disconnect(); removeEventListener("resize", onResize); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  return <canvas ref={ref} className="backdrop" aria-hidden />;
}
