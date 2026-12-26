import { useState } from "react";

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Jana has a keen visual eye and a remarkable ability to translate ideas into smooth and attractive digital interfaces. During her training period with us, she demonstrated good command of the basics of user experience and interface (UX/UI), a clear commitment to quality and delivery dates, and high flexibility in working within the team and developing designs according to feedback. A real and promising addition to any design team.",
    name: "eng. Danny Wehbi",
    role: "CEO | Mary4tech",
    work: "Training Projects",
  },
  {
    id: 2,
    quote:
      "Collaborating with Jana was straightforward from day one. She listens carefully to technical and product requirements, structures components cleanly, and turns rough concepts into responsive, easy-to-use interfaces without unnecessary complexity.",
    name: "Sidra Raydan",
    role: "Electrical Engineer",
    work: "Web Interface & UI",
  },
  {
    id: 3,
    quote:
      "Looking through Jana's portfolio and live demos, her attention to visual balance, clean layout, and responsive details really stands out. Every project feels well-structured and thoughtfully built for a smooth user experience.",
    name: "Yara Allam",
    role: "Biomedical Engineering Student",
    work: "Portfolio Review",
  },
];

const CARD_ACCENT_BORDER = {
  borderTop: "1.5px solid rgba(232, 0, 255, 0.55)",
  borderBottom: "1.5px solid rgba(67, 139, 255, 0.55)",
  borderLeft: "4px solid #E800FF",
  borderRight: "1px solid rgba(255, 255, 255, 0.08)",
};

const TestimonialsSection = () => {
  const [activeId, setActiveId] = useState(TESTIMONIALS[0].id);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative isolate flex min-h-[58svh] w-full items-center overflow-hidden bg-[#050508] py-14 text-white sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 12% 20%, rgba(217,70,239,0.14) 0%, transparent 70%), radial-gradient(ellipse 55% 50% at 88% 80%, rgba(67,139,255,0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div
          data-aos="fade-up"
          className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:mb-10 md:flex-row md:items-end"
        >
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#9BB8FF]">
              Trusted by Teams
            </p>
            <h2
              id="testimonials-heading"
              className="font-display mt-1.5 text-2xl font-bold uppercase tracking-[0.14em] text-white sm:text-3xl lg:text-4xl"
            >
              What Clients Say
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-white/65 sm:text-sm">
            Real feedback from founders, designers, and product leads on collaborating together to
            ship fast, polished React interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => {
            const isActive = activeId === item.id;
            return (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={index * 120}
                className="min-w-0 md:last:col-span-2 lg:last:col-span-1"
              >
                <article
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  tabIndex={0}
                  style={CARD_ACCENT_BORDER}
                  className={`group relative flex h-full flex-col justify-between p-5 transition-all duration-300 focus:outline-none sm:p-6 ${
                    isActive
                      ? "bg-[#101320]/95 shadow-[0_12px_35px_rgba(139,92,246,0.18)]"
                      : "bg-[#0B0D14]/85 hover:bg-[#0F121E]/90"
                  }`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em]">
                      <span className="shrink-0 font-mono text-[#D946EF]">0{index + 1}</span>
                      <span className="min-w-0 truncate border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-[#9BB8FF]">
                        {item.work}
                      </span>
                    </div>

                    <blockquote className="text-sm leading-relaxed text-white/85">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <footer className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="min-w-0">
                      <div className="break-words font-display text-sm font-bold uppercase tracking-[0.12em] text-white">
                        {item.name}
                      </div>
                      <div className="break-words text-xs text-white/60">{item.role}</div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-[#D946EF] shadow-[0_0_10px_#D946EF]"
                          : "bg-[#438BFF]/40"
                      }`}
                    />
                  </footer>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;