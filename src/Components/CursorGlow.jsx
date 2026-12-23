import { useEffect, useRef } from "react";

const CursorGlow = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (e.pointerType !== "mouse" || !glowRef.current) return;
      const interactive = e.target instanceof Element ? e.target.closest("button, a") : null;

      glowRef.current.style.opacity = "1";
      glowRef.current.style.translate = `${e.clientX}px ${e.clientY}px`;
      glowRef.current.style.scale = interactive ? "1.8" : "1";
    };

    const handleDocumentLeave = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleDocumentLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleDocumentLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 opacity-0 transition-[translate,scale,opacity] duration-150 ease-out"
      >
        <div
          className="hero-glow -ml-6 -mt-6 h-12 w-12 rounded-full mix-blend-screen"
          style={{
            background:
              "radial-gradient(circle, #ffffff 0%, rgba(168,85,247,0.95) 14%, rgba(139,92,246,0.5) 34%, rgba(67,139,255,0.22) 55%, transparent 72%)",
          }}
        />
      </div>
    </div>
  );
};

export default CursorGlow;