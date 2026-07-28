import { useEffect, useRef } from "react";
import { useMousePosition } from "../hooks/usePortfolio";

const Cursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const { x, y } = useMousePosition();

  // Smooth lag for ring cursor
  useEffect(() => {
    let ringX = x;
    let ringY = y;
    let animId;

    const lerp = (a, b, t) => a + (b - a) * t;

    const animate = () => {
      ringX = lerp(ringX, x, 0.15);
      ringY = lerp(ringY, y, 0.15);

      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [x, y]);

  // Position dot cursor
  useEffect(() => {
    if (dotRef.current) {
      dotRef.current.style.left = `${x}px`;
      dotRef.current.style.top = `${y}px`;
    }
  }, [x, y]);

  // Expand ring on hoverable elements using single window event delegation (0 memory leaks)
  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target.closest("a, button, [role='button'], input, textarea");
      if (ringRef.current) {
        if (target) {
          ringRef.current.style.width = "56px";
          ringRef.current.style.height = "56px";
          ringRef.current.style.borderColor = "rgba(99,102,241,0.9)";
          ringRef.current.style.backgroundColor = "rgba(99,102,241,0.06)";
        } else {
          ringRef.current.style.width = "36px";
          ringRef.current.style.height = "36px";
          ringRef.current.style.borderColor = "rgba(99,102,241,0.6)";
          ringRef.current.style.backgroundColor = "transparent";
        }
      }
    };

    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    return () => window.removeEventListener("mouseover", handleMouseOver);
  }, []);

  // Desktop only check
  if (typeof window !== "undefined" && window.innerWidth < 768) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
};

export default Cursor;
