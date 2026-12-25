import { useEffect, useRef, useState } from "react";
import {
  FaCode,
  FaCompassDrafting,
  FaLayerGroup,
  FaPalette,
  FaRocket,
  FaShieldHalved,
} from "react-icons/fa6";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Brief",
    phase: "Alignment",
    description:
      "I clarify your goals, target audience, core pages, and exact scope so every screen starts with a clear purpose.",
    outcome: "Clear project scope & timeline",
    Icon: FaCompassDrafting,
    side: "left",
    rowTopClass: "lg:top-[5%]",
  },
  {
    step: "02",
    title: "Structure & User Flow",
    phase: "Architecture",
    description:
      "I map out section order, navigation paths, and content hierarchy so visitors find what matters without friction.",
    outcome: "Wireframe flow & page structure",
    Icon: FaLayerGroup,
    side: "right",
    rowTopClass: "lg:top-[21%]",
  },
  {
    step: "03",
    title: "Visual & Editorial Direction",
    phase: "Design System",
    description:
      "I craft typography, spacing, color accents, and responsive layouts tailored to your brand identity and screen sizes.",
    outcome: "Cohesive UI & responsive system",
    Icon: FaPalette,
    side: "left",
    rowTopClass: "lg:top-[37%]",
  },
  {
    step: "04",
    title: "Front-End & Integrations",
    phase: "Development",
    description:
      "I build clean React components, interactive states, form validation, and API connections with reliable behavior.",
    outcome: "Working interactive build",
    Icon: FaCode,
    side: "right",
    rowTopClass: "lg:top-[53%]",
  },
  {
    step: "05",
    title: "QA, SEO & Polish",
    phase: "Verification",
    description:
      "I review semantic HTML structure, metadata readiness, layout alignment, and cross-device responsiveness before launch.",
    outcome: "Tested & SEO-ready interface",
    Icon: FaShieldHalved,
    side: "left",
    rowTopClass: "lg:top-[69%]",
  },
  {
    step: "06",
    title: "Live Launch & Handoff",
    phase: "Deployment",
    description:
      "I deploy the production build to hosting, verify live endpoints, and hand over a clean, maintainable codebase.",
    outcome: "Live site & clean handoff",
    Icon: FaRocket,
    side: "right",
    rowTopClass: "lg:top-[84%]",
  },
];

// Desktop: angular zigzag path with very subtle corner rounding
const ZIGZAG_CURVE_D =
  "M 300 12 L 300 65 Q 300 78 288 85 L 165 175 Q 150 186 165 197 L 435 355 Q 450 365 435 377 L 165 535 Q 150 545 165 557 L 435 715 Q 450 725 435 737 L 165 895 Q 150 905 165 917 L 300 1010 L 300 1190";

const ORGANIC_CURVE_D =
  "M 300 12 C 135 65, 485 125, 345 195 C 205 265, 515 320, 255 395 C 55 455, 470 535, 330 615 C 185 695, 505 765, 265 845 C 85 905, 455 985, 315 1065 C 215 1125, 375 1165, 300 1190";

const ProcessSection = () => {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const mobilePathRef = useRef(null);

  const [pathLength, setPathLength] = useState(0);
  const [mobilePathLength, setMobilePathLength] = useState(0);
  const [drawProgress, setDrawProgress] = useState(0);

  useEffect(() => {
    const updateLengths = () => {
      if (pathRef.current) {
        setPathLength(pathRef.current.getTotalLength());
      }
      if (mobilePathRef.current) {
        setMobilePathLength(mobilePathRef.current.getTotalLength());
      }
    };

    updateLengths();

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDrawProgress(1);
      return;
    }

    let rafId = null;

    const updateProgress = () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const rect = sectionEl.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const start = viewportH * 0.72;
      const end = Math.max(rect.height - viewportH * 0.25, 1);
      const scrolled = start - rect.top;
      const next = Math.min(1, Math.max(0, scrolled / end));

      setDrawProgress(next);
    };

    const onScrollOrResize = () => {
      if (rafId) return;

      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateLengths();
        updateProgress();
      });
    };

    updateProgress();

    window.addEventListener("scroll", onScrollOrResize, {
      passive: true,
    });

    window.addEventListener("resize", onScrollOrResize);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);

      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const dashOffset = pathLength
    ? pathLength * (1 - drawProgress)
    : 0;

  const mobileDashOffset = mobilePathLength
    ? mobilePathLength * (1 - drawProgress)
    : 0;

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="relative isolate w-full overflow-hidden bg-[#050508] py-12 text-white sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, #050508 0%, rgba(5,5,8,0.65) 45%, #050508 100%), radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), radial-gradient(ellipse 55% 45% at 20% 50%, rgba(232,0,255,0.09) 0%, transparent 75%), radial-gradient(ellipse 55% 45% at 80% 50%, rgba(67,139,255,0.12) 0%, transparent 75%)",
          backgroundSize:
            "100% 100%, 24px 24px, 100% 100%, 100% 100%",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <header
          data-aos="fade-down"
          data-aos-duration="750"
          className="mb-10 flex flex-col justify-between gap-5 lg:mb-12 lg:flex-row lg:items-end"
        >
          <div
            data-aos="fade-right"
            data-aos-delay="80"
            data-aos-duration="750"
          >
            <p className="font-display text-[11px] font-bold tracking-[0.12em] text-[#9BB8FF] sm:text-xs">
              How I Build &amp; Ship
            </p>

            <h2
              id="process-heading"
              className="font-display mt-3 text-2xl font-bold uppercase tracking-[0.12em] text-white sm:text-3xl lg:text-4xl"
            >
              From Concept to Launch
            </h2>
          </div>

          <p
            data-aos="fade-left"
            data-aos-delay="140"
            data-aos-duration="750"
            className="max-w-lg text-xs leading-[1.9] text-white/60 sm:text-sm"
          >
            A step-by-step path from initial planning to live deployment, with each milestone
            aligned directly along the build flow.
          </p>
        </header>

        <div className="process-timeline relative mx-auto max-w-6xl">
          {/* Desktop Zigzag Path */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
          >
            <svg
              viewBox="0 0 600 1200"
              preserveAspectRatio="none"
              className="mx-auto h-full w-[540px]"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="processZigzagGradient"
                  x1="300"
                  y1="12"
                  x2="300"
                  y2="1190"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#E800FF" />
                  <stop offset="50%" stopColor="#D946EF" />
                  <stop offset="100%" stopColor="#438BFF" />
                </linearGradient>
              </defs>

              <path
                d={ZIGZAG_CURVE_D}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2"
              />

              <path
                ref={pathRef}
                d={ZIGZAG_CURVE_D}
                stroke="url(#processZigzagGradient)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={
                  pathLength
                    ? {
                        strokeDasharray: pathLength,
                        strokeDashoffset: dashOffset,
                      }
                    : undefined
                }
              />
            </svg>
          </div>

          {/* Mobile and Tablet Path */}
          <div
            aria-hidden="true"
            className="process-mobile-curve pointer-events-none absolute inset-y-0 left-0 w-[76px] sm:w-[100px] lg:hidden"
          >
            <svg
              viewBox="0 0 600 1200"
              preserveAspectRatio="none"
              className="h-full w-full"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="processMobileCurveGrad"
                  x1="300"
                  y1="12"
                  x2="300"
                  y2="1190"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#E800FF" />
                  <stop offset="50%" stopColor="#D946EF" />
                  <stop offset="100%" stopColor="#438BFF" />
                </linearGradient>
              </defs>

              <path
                d={ORGANIC_CURVE_D}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2"
              />

              <path
                ref={mobilePathRef}
                d={ORGANIC_CURVE_D}
                stroke="url(#processMobileCurveGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                style={
                  mobilePathLength
                    ? {
                        strokeDasharray: mobilePathLength,
                        strokeDashoffset: mobileDashOffset,
                      }
                    : undefined
                }
              />
            </svg>
          </div>

          <ol className="process-steps relative z-10 space-y-8 lg:static lg:space-y-0">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.Icon;
              const isLeft = item.side === "left";
              const threshold = (idx + 0.3) / PROCESS_STEPS.length;
              const isReached = drawProgress >= threshold;

              return (
                <li
                  key={item.step}
                  data-aos={isLeft ? "fade-right" : "fade-left"}
                  data-aos-delay={idx * 65}
                  data-aos-duration="700"
                  className={`process-step process-step-${item.side} lg:absolute ${item.rowTopClass} ${
                    isLeft
                      ? "lg:left-0 lg:text-right"
                      : "lg:right-0 lg:text-left"
                  }`}
                >
                  <div
                    className={`flex items-center gap-2.5 ${
                      isLeft
                        ? "lg:justify-end"
                        : "lg:justify-start"
                    }`}
                  >
                    <span
                      className={`inline-flex h-2 w-2 shrink-0 rotate-45 transition-colors duration-300 ${
                        isReached
                          ? "bg-[#E800FF] shadow-[0_0_8px_#E800FF]"
                          : "bg-white/30"
                      }`}
                    />

                    <span className="font-display text-xs font-bold tracking-[0.2em] text-[#D946EF]">
                      {item.step}
                    </span>

                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9BB8FF]">
                      {item.phase}
                    </span>
                  </div>

                  <div
                    className={`mt-1.5 flex items-center gap-2.5 ${
                      isLeft
                        ? "lg:flex-row-reverse"
                        : "lg:flex-row"
                    }`}
                  >
                    <Icon
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 ${
                        isLeft
                          ? "text-[#D946EF]"
                          : "text-[#9BB8FF]"
                      }`}
                    />

                    <h3 className="font-display text-sm font-bold uppercase tracking-[0.09em] text-white sm:text-base">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-xs leading-[1.8] text-white/70 sm:text-[13px]">
                    {item.description}
                  </p>

                  <p className="mt-1 text-[11px] font-medium text-[#9BB8FF]">
                    {item.outcome}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;