import { useEffect, useRef } from "react";

/**
 * CursorGlow renders a fixed full-viewport layer with a soft amber radial
 * gradient that follows the pointer. It is purely decorative — the layer is
 * pointer-events-none and sits behind the rest of the page (z-index: -1).
 *
 * - Honors `prefers-reduced-motion`: the cursor follow is disabled and a
 *   static center gradient remains.
 * - Disabled on coarse pointers (touch-only devices) to avoid wasted paint.
 */
const CursorGlow = () => {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef<{ x: number; y: number }>({ x: -1000, y: -1000 });
  const currentRef = useRef<{ x: number; y: number }>({ x: -1000, y: -1000 });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduce) {
      // Center the glow for static / touch devices.
      node.style.setProperty("--gx", "50%");
      node.style.setProperty("--gy", "35%");
      return;
    }

    const onMove = (event: PointerEvent) => {
      targetRef.current = { x: event.clientX, y: event.clientY };
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(tick);
    };

    const tick = () => {
      rafRef.current = null;
      const target = targetRef.current;
      const current = currentRef.current;
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
        currentRef.current = target;
      } else {
        // Smooth follow using exponential easing (factor ~0.18).
        currentRef.current = {
          x: current.x + dx * 0.18,
          y: current.y + dy * 0.18,
        };
      }
      const { x, y } = currentRef.current;
      node.style.setProperty("--gx", `${x}px`);
      node.style.setProperty("--gy", `${y}px`);
      if (
        Math.abs(target.x - currentRef.current.x) > 0.5 ||
        Math.abs(target.y - currentRef.current.y) > 0.5
      ) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="cursor-glow-layer"
      style={
        {
          // Initial values used until first pointer move.
          ["--gx" as string]: "-1000px",
          ["--gy" as string]: "-1000px",
        } as React.CSSProperties
      }
    />
  );
};

export default CursorGlow;