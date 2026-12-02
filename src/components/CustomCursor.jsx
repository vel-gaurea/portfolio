import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const DESKTOP_CURSOR_QUERY =
  "(min-width: 768px) and (hover: hover) and (pointer: fine)";

const getIsDesktopCursor = () =>
  typeof window !== "undefined" &&
  window.matchMedia(DESKTOP_CURSOR_QUERY).matches;

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(getIsDesktopCursor);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_CURSOR_QUERY);
    const onMediaChange = (e) => setEnabled(e.matches);
    mq.addEventListener("change", onMediaChange);
    return () => mq.removeEventListener("change", onMediaChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e) => {
      gsap.to(cursor, {
        x: e.clientX - 10,
        y: e.clientY - 10,
        duration: 0.8,
        ease: "back.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      gsap.killTweensOf(cursor);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      style={{
        height: "20px",
        width: "20px",
        backgroundColor: "#33C2CC",
        borderRadius: "50%",
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 999999,
        mixBlendMode: "difference",
        willChange: "transform",
      }}
    />
  );
};

export default CustomCursor;