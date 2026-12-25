import { useEffect, useRef } from "react";
import HeroImage from "../../assets/images/hero3.webp";

const STYLES = `
@keyframes hero-marquee { to { transform: translateX(-50%); } }
@keyframes hero-wave { to { translate: 0 -8px; } }
@keyframes hero-rise { from { opacity: 0; translate: 0 18px; } to { opacity: 1; translate: 0 0; } }
@property --hero-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
@keyframes hero-draw { 0% { --hero-angle: 0deg; opacity: 1; } 65%, 88% { --hero-angle: 360deg; opacity: 1; } 100% { --hero-angle: 360deg; opacity: 0; } }
@keyframes hero-pulse { 0%, 100% { opacity: .65; scale: .85; } 50% { opacity: 1; scale: 1.15; } }
.hero-marquee { animation: hero-marquee 45s linear infinite; }
.hero-wave { animation: hero-wave 1.6s ease-in-out infinite alternate; }
.hero-rise { animation: hero-rise .85s cubic-bezier(.22,1,.36,1) both; }
.hero-draw { color: transparent; -webkit-text-stroke: 1.5px #7C8BFF; -webkit-mask-image: conic-gradient(#000 var(--hero-angle), transparent 0); mask-image: conic-gradient(#000 var(--hero-angle), transparent 0); animation: hero-draw 3.2s ease-in-out infinite; }
.hero-glow { animation: hero-pulse 1.4s ease-in-out infinite; }
@media (hover: hover) and (pointer: fine) {
  .hero-root, .hero-root * { cursor: none; }
}
@media (prefers-reduced-motion: reduce) {
  .hero-marquee, .hero-wave, .hero-rise, .hero-glow { animation: none; }
  .hero-draw { animation: none; --hero-angle: 360deg; }
}
`;

const NAME_CLASS =
  "font-display origin-center scale-x-[0.64] scale-y-[1.85] whitespace-nowrap py-8 text-[clamp(36px,9.5vw,165px)] font-bold uppercase leading-[1.05] tracking-[0.14em] text-white/95 max-[606px]:scale-x-[0.62] max-[606px]:scale-y-[1.55] max-[606px]:py-3 max-[606px]:text-[clamp(34px,9vw,64px)] sm:tracking-[0.18em]";

const LABEL_CLASS =
  "font-display scale-x-[0.88] whitespace-nowrap text-[clamp(11px,1.25vw,18px)] font-bold uppercase tracking-[0.24em] text-[#9BB8FF] sm:scale-x-[0.94] sm:tracking-[0.3em]";

const ContourGlyph = ({ glyph }) => (
  <span aria-hidden="true" className="relative inline-block select-none">
    <span className="text-white">{glyph}</span>
    <span className="pointer-events-none absolute inset-0 drop-shadow-[0_0_6px_#8B5CF6]">
      <span className="hero-draw block">{glyph}</span>
    </span>
  </span>
);

const HeroSection = () => {
  const sectionRef = useRef(null);
  const glowRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const handleGlobalPointerMove = (e) => {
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

    window.addEventListener("pointermove", handleGlobalPointerMove, { passive: true });
    document.addEventListener("mouseleave", handleDocumentLeave);

    return () => {
      window.removeEventListener("pointermove", handleGlobalPointerMove);
      document.removeEventListener("mouseleave", handleDocumentLeave);
    };
  }, []);

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse" || !sectionRef.current || !imageRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    imageRef.current.style.translate = `${(x / rect.width - 0.5) * -12}px 0`;
  };

  const handlePointerLeave = () => {
    if (imageRef.current) {
      imageRef.current.style.translate = "0 0";
    }
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="hero-root relative isolate h-[100svh] min-h-[560px] w-full overflow-hidden bg-[#050508] text-white"
    >
      <style>{STYLES}</style>

      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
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

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 15% 10%, rgba(67,139,255,0.34) 0%, rgba(124,58,237,0.2) 45%, transparent 100%), radial-gradient(ellipse 55% 50% at 90% 90%, rgba(139,92,246,0.28) 0%, rgba(37,99,235,0.14) 48%, transparent 100%)",
        }}
      />

      <div className="pointer-events-none absolute left-5 top-20 z-30 sm:left-16 sm:top-28">
        <div className="hero-rise">
          <p className={`${LABEL_CLASS} origin-left`}>
            <span className="sr-only">Hello, I am Jana Darwish</span>
            <span aria-hidden="true">
              <ContourGlyph glyph="H" />
              <span>ELLO, </span>
              <ContourGlyph glyph="I" />
              <span> </span>
              <ContourGlyph glyph="A" />
              <span>M</span>
            </span>
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[40%] z-10 -translate-y-1/2 sm:top-1/2">
        <div className="hero-rise" style={{ animationDelay: ".25s" }}>
          <div className="hero-marquee flex w-max">
            {[0, 1, 2, 3].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 items-center gap-3 pr-3 sm:gap-5 sm:pr-5"
              >
                <div className="hero-wave">
                  <div className={`smoke-glow-jana ${NAME_CLASS}`}>JANA</div>
                </div>
                <div className="hero-wave" style={{ animationDelay: ".3s" }}>
                  <div className={`smoke-glow-darwish ${NAME_CLASS}`}>DARWISH</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={imageRef}
        className="pointer-events-none absolute inset-x-0 bottom-52 top-28 z-20 transition-[translate] duration-700 ease-out min-[407px]:max-[639px]:bottom-36 min-[407px]:max-[639px]:top-24 sm:bottom-0 sm:top-20 lg:bottom-0 lg:top-28"
      >
        <div className="hero-rise h-full w-full" style={{ animationDelay: ".5s" }}>
          <img
            src={HeroImage}
            alt="Jana Darwish"
            fetchPriority="high"
            className="h-full w-full translate-x-0 object-contain object-bottom min-[407px]:max-[639px]:origin-bottom min-[407px]:max-[639px]:scale-[1.14] sm:origin-bottom sm:translate-x-[calc(-6%-100px)] sm:scale-[1.1] lg:translate-x-[-19%] lg:scale-[1.07]"
            style={{
              filter:
                "drop-shadow(0 0 14px rgba(168,85,247,0.25)) drop-shadow(0 12px 36px rgba(0,0,0,0.92))",
              maskImage: "linear-gradient(to bottom, #000 82%, transparent 100%)",
            }}
          />
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-[#050508] to-transparent" />

      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-30 flex flex-col items-center gap-3 px-5 text-center lg:left-1/2 lg:right-6 lg:bottom-14 lg:items-start lg:gap-5 lg:px-0 lg:text-left xl:left-[55%]">
        <div className="hero-rise" style={{ animationDelay: ".65s" }}>
          <div className="flex items-center gap-2.5 border border-white/10 bg-[#0B0D14]/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-[11px]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#D946EF] shadow-[0_0_10px_#D946EF] motion-reduce:animate-none" />
            Available for work
          </div>
        </div>

        <div className="hero-rise lg:ml-6 xl:ml-10" style={{ animationDelay: ".75s" }}>
          <h1 className={`${LABEL_CLASS} origin-center lg:origin-left`}>
            <span className="sr-only">Front-End Developer</span>
            <span aria-hidden="true">
              <ContourGlyph glyph="F" />
              <span>RONT-END </span>
              <ContourGlyph glyph="D" />
              <ContourGlyph glyph="E" />
              <span>VELOPER</span>
            </span>
          </h1>
        </div>

        <p
          className="hero-rise max-w-[19rem] text-balance text-sm leading-relaxed text-white/80 sm:max-w-md sm:text-base lg:ml-12 lg:max-w-[20rem] xl:ml-20"
          style={{ animationDelay: ".85s" }}
        >
          I build fast, responsive web interfaces with React.
        </p>

        <div className="hero-rise flex gap-3 lg:ml-[4.5rem] xl:ml-[7.5rem]" style={{ animationDelay: ".95s" }}>
          {[
            { label: "Selected Work", id: "projects" },
            { label: "Contact Me", id: "contact" },
          ].map(({ label, id }) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              className="pointer-events-auto cursor-pointer whitespace-nowrap bg-[#0B0D14]/90 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/95 transition-colors duration-300 hover:bg-[#121626] hover:text-white sm:px-5 sm:text-[11px]"
              style={{
                borderTop: "1.5px solid #E800FF",
                borderBottom: "1.5px solid #438BFF",
                borderLeft: "4px solid #E800FF",
                borderRight: "1px solid rgba(67,139,255,0.45)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;