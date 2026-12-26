import { useEffect, useRef } from 'react';

export default function BackgroundCanvas({ theme }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let rafId = null;
    let scrollOffset = -(window.scrollY || 0) * 0.14;
    const pointer = { x: -9999, y: -9999, active: false };

    const getPalette = () =>
      themeRef.current === 'dark'
        ? {
            node: '99, 193, 212',
            warm: '228, 156, 93',
            line: '99, 193, 212',
            nodeAlpha: 0.42,
            lineAlpha: 0.16,
            pointerAlpha: 0.3,
          }
        : {
            node: '12, 84, 96',
            warm: '181, 104, 41',
            line: '12, 84, 96',
            nodeAlpha: 0.27,
            lineAlpha: 0.11,
            pointerAlpha: 0.22,
          };

    const wrapY = (y) => {
      const span = height + 40;
      return (((y + scrollOffset) % span) + span) % span - 20;
    };

    const createNodes = () => {
      const count = Math.min(68, Math.max(24, Math.floor((width * height) / 26000)));
      nodes = Array.from({ length: count }, (_, idx) => {
        const speed = 0.16 + Math.random() * 0.25;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.25 + Math.random() * 1.9,
          warm: idx % 7 === 0,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
    };

    const step = (time) => {
      const palette = getPalette();
      const maxDist = width < 700 ? 115 : 148;
      const pointerDist = 180;
      const t = time * 0.0012;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (pointer.active) {
          const ny = wrapY(n.y);
          const dxp = pointer.x - n.x;
          const dyp = pointer.y - ny;
          const distP = Math.hypot(dxp, dyp);
          if (distP > 36 && distP < pointerDist) {
            const pull = (1 - distP / pointerDist) * 0.0065;
            n.x += dxp * pull;
            n.y += dyp * pull;
          }
        }

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ay = wrapY(a.y);

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const by = wrapY(b.y);
          const dist = Math.hypot(a.x - b.x, ay - by);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * palette.lineAlpha;
            ctx.strokeStyle = `rgba(${palette.line}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, ay);
            ctx.lineTo(b.x, by);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const distP = Math.hypot(a.x - pointer.x, ay - pointer.y);
          if (distP < pointerDist) {
            const alpha = (1 - distP / pointerDist) * palette.pointerAlpha;
            ctx.strokeStyle = `rgba(${a.warm ? palette.warm : palette.line}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, ay);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        const pulse = 0.72 + 0.28 * Math.sin(t + a.phase);
        const color = a.warm ? palette.warm : palette.node;
        ctx.fillStyle = `rgba(${color}, ${(palette.nodeAlpha * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(a.x, ay, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(step);
    };

    const onScroll = () => {
      scrollOffset = -(window.scrollY || 0) * 0.14;
    };
    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    rafId = window.requestAnimationFrame(step);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />
      <div className="bg-orbs" aria-hidden="true">
        <span className="bg-orb orb-1" />
        <span className="bg-orb orb-2" />
        <span className="bg-orb orb-3" />
      </div>
    </>
  );
}
