"use client";

import { useEffect, useRef } from "react";

/**
 * Vaste achtergrond achter de hele site:
 * - een raster van punten dat meeschuift met scrollen (parallax) en wegbuigt rond de muis
 * - "datapakketjes" die over de rasterlijnen schieten
 * - grote kleurvlekken die met de scrollpositie verschuiven en van kleur wisselen
 */
export default function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbA = useRef<HTMLDivElement>(null);
  const orbB = useRef<HTMLDivElement>(null);
  const orbC = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 30;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let velocity = 0;

    type Packet = { x: number; y: number; dir: 0 | 1; speed: number; life: number; len: number };
    const packets: Packet[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };
    const onLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const spawn = () => {
      const dir = Math.random() > 0.5 ? 0 : 1;
      packets.push({
        x: dir === 0 ? -40 : Math.round((Math.random() * w) / GAP) * GAP,
        y: dir === 1 ? -40 : Math.round((Math.random() * h) / GAP) * GAP,
        dir,
        speed: 1.2 + Math.random() * 1.5,
        life: 1,
        len: 40 + Math.random() * 80,
      });
    };

    let raf = 0;
    let frame = 0;
    const draw = () => {
      frame++;
      const prev = smoothScroll;
      smoothScroll += (scrollY - smoothScroll) * 0.12;
      velocity += (smoothScroll - prev - velocity) * 0.2;

      if (mouse.tx < -1000) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      } else {
        if (mouse.x < -1000) {
          mouse.x = mouse.tx;
          mouse.y = mouse.ty;
        }
        mouse.x += (mouse.tx - mouse.x) * 0.15;
        mouse.y += (mouse.ty - mouse.y) * 0.15;
      }

      ctx.clearRect(0, 0, w, h);

      // Raster met parallax: schuift langzamer dan de pagina
      const offset = -((smoothScroll * 0.35) % GAP);
      const stretch = 0;
      const R = 150;

      for (let gy = offset - GAP; gy < h + GAP; gy += GAP) {
        for (let gx = 0; gx < w + GAP; gx += GAP) {
          let x = gx;
          let y = gy;
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          let alpha = 0.09;
          let size = 1;
          let orange = 0;
          if (dist < R) {
            const f = 1 - dist / R;
            const push = f * f * 9;
            x += (dx / (dist || 1)) * push;
            y += (dy / (dist || 1)) * push;
            alpha = 0.09 + f * 0.32;
            size = 1 + f * 0.6;
            orange = f;
          }
          if (stretch > 0.5) {
            ctx.fillStyle = `rgba(60,198,180,${alpha * 0.8})`;
            ctx.fillRect(x - size / 2, y - stretch / 2, size, stretch + size);
          } else {
            ctx.fillStyle =
              orange > 0.05
                ? `rgba(${Math.round(60 + 173 * orange)},${Math.round(198 - 46 * orange)},${Math.round(180 - 126 * orange)},${alpha})`
                : `rgba(147,168,166,${alpha})`;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Datapakketjes over de rasterlijnen
      if (!reduce && frame % 70 === 0 && packets.length < 4) spawn();
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        const boost = 1;
        if (p.dir === 0) p.x += p.speed * boost;
        else p.y += p.speed * boost;
        const py = p.dir === 0 ? p.y + offset : p.y;
        const grad =
          p.dir === 0
            ? ctx.createLinearGradient(p.x - p.len, py, p.x, py)
            : ctx.createLinearGradient(p.x, py - p.len, p.x, py);
        grad.addColorStop(0, "rgba(233,152,54,0)");
        grad.addColorStop(1, "rgba(233,152,54,0.4)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        if (p.dir === 0) {
          ctx.moveTo(p.x - p.len, py);
          ctx.lineTo(p.x, py);
        } else {
          ctx.moveTo(p.x, py - p.len);
          ctx.lineTo(p.x, py);
        }
        ctx.stroke();
        ctx.fillStyle = "rgba(245,179,95,0.5)";
        ctx.beginPath();
        ctx.arc(p.x, py, 1.8, 0, Math.PI * 2);
        ctx.fill();
        if (p.x > w + p.len || p.y > h + p.len) packets.splice(i, 1);
      }

      // Kleurvlekken bewegen mee met de scrollpositie
      const max = Math.max(document.documentElement.scrollHeight - h, 1);
      const prog = smoothScroll / max;
      const t = prog * Math.PI * 2;
      if (orbA.current)
        orbA.current.style.transform = `translate3d(${Math.sin(t) * 15}vw, ${-prog * 20 + Math.cos(t * 1.3) * 5}vh, 0) scale(${1 + Math.sin(t) * 0.08})`;
      if (orbB.current)
        orbB.current.style.transform = `translate3d(${-Math.cos(t * 0.8) * 14}vw, ${prog * 15}vh, 0) scale(${1.05 - Math.cos(t) * 0.08})`;
      if (orbC.current) {
        orbC.current.style.transform = `translate3d(${Math.sin(t * 1.6) * 10}vw, ${Math.sin(t) * 12}vh, 0)`;
        orbC.current.style.opacity = `${0.2 + Math.abs(Math.sin(t * 1.5)) * 0.15}`;
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div
        ref={orbA}
        className="absolute left-[10%] top-[5%] h-[55vmax] w-[55vmax] rounded-full opacity-25 blur-[120px] will-change-transform"
        style={{ background: "radial-gradient(circle, rgba(233,152,54,0.55), transparent 65%)" }}
      />
      <div
        ref={orbB}
        className="absolute right-[0%] top-[35%] h-[60vmax] w-[60vmax] rounded-full opacity-35 blur-[130px] will-change-transform"
        style={{ background: "radial-gradient(circle, rgba(18,90,86,0.9), transparent 65%)" }}
      />
      <div
        ref={orbC}
        className="absolute left-[35%] top-[50%] h-[35vmax] w-[35vmax] rounded-full blur-[100px] will-change-transform"
        style={{ background: "radial-gradient(circle, rgba(60,198,180,0.45), transparent 65%)" }}
      />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(6,19,20,0.75)_100%)]" />
    </div>
  );
}
