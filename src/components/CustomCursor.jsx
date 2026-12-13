import { useEffect, useRef } from "react";
import useMediaQuery from "../hooks/useMediaQuery";

// Soft glow that follows the mouse. Only rendered for fine pointers (mouse/trackpad),
// and positioned via a ref + requestAnimationFrame so mouse moves never re-render React.
export default function CustomCursor() {
  const enabled = useMediaQuery("(hover: hover) and (pointer: fine)");
  const ref = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    let x = -200;
    let y = -200;

    const apply = () => {
      frame = 0;
      if (ref.current) ref.current.style.transform = `translate3d(${x - 80}px, ${y - 80}px, 0)`;
    };
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] h-40 w-40 rounded-full"
      style={{
        transform: "translate3d(-200px, -200px, 0)",
        willChange: "transform",
        background:
          "radial-gradient(circle, rgba(236,72,153,0.35) 0%, rgba(59,130,246,0.22) 40%, transparent 70%)",
      }}
    />
  );
}
