import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover) { el.style.display = "none"; return; }

    let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let x = tx, y = ty, raf = 0;

    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; el.style.opacity = "1"; };
    const onLeave = () => { el.style.opacity = "0"; };
    const tick = () => {
      const k = reduce ? 1 : 0.12;
      x += (tx - x) * k;
      y += (ty - y) * k;
      el.style.transform = `translate3d(${x - 140}px, ${y - 140}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 280,
        height: 280,
        borderRadius: "50%",
        pointerEvents: "none",
        zIndex: 9999,
        opacity: 0,
        background:
          "radial-gradient(circle, rgba(59,130,246,0.14) 0%, rgba(34,211,238,0.06) 45%, transparent 70%)",
        filter: "blur(24px)",
        mixBlendMode: "screen",
        willChange: "transform",
        transition: "opacity .3s ease",
      }}
    />
  );
}

