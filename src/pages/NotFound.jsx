import { useEffect } from "react";
import { Link } from "react-router-dom";

const STYLES = `
@keyframes nf-draw-stroke {
  0% {
    stroke-dashoffset: 900;
    opacity: 0.35;
  }
  100% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
}
@keyframes nf-pulse-glow {
  0%, 100% {
    opacity: 0.55;
  }
  50% {
    opacity: 0.9;
  }
}
.nf-stroke-draw {
  stroke-dasharray: 900;
  stroke-dashoffset: 900;
  animation: nf-draw-stroke 1.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.nf-stroke-draw-delayed {
  stroke-dasharray: 900;
  stroke-dashoffset: 900;
  animation: nf-draw-stroke 1.45s cubic-bezier(0.22, 1, 0.36, 1) 0.25s forwards;
}
.nf-ambient-glow {
  animation: nf-pulse-glow 4.5s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .nf-stroke-draw,
  .nf-stroke-draw-delayed {
    animation: none;
    stroke-dashoffset: 0;
    opacity: 1;
  }
  .nf-ambient-glow {
    animation: none;
    opacity: 0.72;
  }
}
`;

const PRIMARY_BUTTON_BORDER = {
  borderTop: "1.5px solid #E800FF",
  borderBottom: "1.5px solid #438BFF",
  borderLeft: "4px solid #E800FF",
  borderRight: "1px solid rgba(67,139,255,0.45)",
};

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9BB8FF]";

const NotFound = () => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "404 — Page Not Found | Jana Darwish";

    let robotsMeta = document.querySelector('meta[name="robots"]');
    const createdRobotsMeta = !robotsMeta;
    const prevRobotsContent = robotsMeta ? robotsMeta.getAttribute("content") : null;

    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute("content", "noindex, follow");

    return () => {
      document.title = prevTitle;
      if (createdRobotsMeta && robotsMeta?.parentNode) {
        robotsMeta.parentNode.removeChild(robotsMeta);
      } else if (robotsMeta && prevRobotsContent !== null) {
        robotsMeta.setAttribute("content", prevRobotsContent);
      }
    };
  }, []);

  return (
    <main
      id="not-found"
      aria-labelledby="not-found-heading"
      className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#050508] px-4 py-16 text-white sm:px-8"
    >
      <style>{STYLES}</style>

      <h1 id="not-found-heading" className="sr-only">
        404 Page Not Found — Jana Darwish Portfolio
      </h1>

      <div
        aria-hidden="true"
        className="nf-ambient-glow pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 48% 42% at 0% 0%, rgba(232,0,255,0.22) 0%, transparent 72%), radial-gradient(ellipse 48% 42% at 100% 0%, rgba(67,139,255,0.24) 0%, transparent 72%), radial-gradient(ellipse 48% 42% at 0% 100%, rgba(67,139,255,0.22) 0%, transparent 72%), radial-gradient(ellipse 48% 42% at 100% 100%, rgba(139,92,246,0.24) 0%, transparent 72%), radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(5,5,8,0.35) 0%, rgba(5,5,8,0.55) 50%, rgba(5,5,8,0.35) 100%)",
          backgroundSize:
            "100% 100%, 100% 100%, 100% 100%, 100% 100%, 24px 24px, 100% 100%",
        }}
      />

      <article className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <header className="w-full">
          <div className="mb-3 inline-flex items-center gap-2.5 border border-white/10 bg-[#0B0D14]/85 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9BB8FF] sm:text-[11px]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#D946EF] shadow-[0_0_10px_#D946EF]"
            />
            <span>Route Unresolved</span>
          </div>

          <div
            aria-hidden="true"
            className="relative mx-auto my-1 flex max-w-[620px] items-center justify-center"
          >
            <svg
              viewBox="0 0 600 260"
              fill="none"
              className="h-auto w-full drop-shadow-[0_0_26px_rgba(139,92,246,0.3)]"
            >
              <defs>
                <linearGradient
                  id="nfStrokeGrad"
                  x1="20"
                  y1="18"
                  x2="580"
                  y2="242"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#E800FF" />
                  <stop offset="50%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#438BFF" />
                </linearGradient>
              </defs>

              <path
                d="M142 238V22L28 158H166"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="12"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M142 238V22L28 158H166"
                stroke="url(#nfStrokeGrad)"
                strokeWidth="14"
                strokeLinecap="square"
                strokeLinejoin="miter"
                className="nf-stroke-draw"
              />

              <polygon
                points="300,20 374,130 300,240 226,130"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="12"
                strokeLinejoin="miter"
              />
              <polygon
                points="300,20 374,130 300,240 226,130"
                stroke="url(#nfStrokeGrad)"
                strokeWidth="14"
                strokeLinejoin="miter"
                className="nf-stroke-draw-delayed"
              />
              <line
                x1="264"
                y1="76"
                x2="336"
                y2="184"
                stroke="#D946EF"
                strokeWidth="9"
                strokeLinecap="square"
                className="nf-stroke-draw-delayed"
              />

              <path
                d="M526 238V22L412 158H550"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="12"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M526 238V22L412 158H550"
                stroke="url(#nfStrokeGrad)"
                strokeWidth="14"
                strokeLinecap="square"
                strokeLinejoin="miter"
                className="nf-stroke-draw"
              />
            </svg>
          </div>

          <h2
            aria-hidden="true"
            className="font-display mt-2 text-2xl font-bold uppercase tracking-[0.14em] text-white sm:text-3xl lg:text-4xl"
          >
            Lost in the Grid
          </h2>
        </header>

        <p className="mt-4 max-w-lg text-xs leading-relaxed text-white/70 sm:text-sm">
          The page or route you requested does not exist or may have moved. Return to the main
          portfolio or browse the selected projects.
        </p>

        <nav
          aria-label="Recovery navigation"
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <Link
            to="/"
            style={PRIMARY_BUTTON_BORDER}
            className={`bg-[#0B0D14]/90 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#121626] ${FOCUS_RING}`}
          >
            Back to Home
          </Link>

          <Link
            to="/projects"
            className={`border border-white/15 bg-[#0B0D14]/70 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/85 transition-colors duration-300 hover:border-[#438BFF]/60 hover:text-white ${FOCUS_RING}`}
          >
            View Projects
          </Link>
        </nav>
      </article>
    </main>
  );
};

export default NotFound;