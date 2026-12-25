import { FaFigma, FaGitAlt, FaGithub } from "react-icons/fa";

const AREAS = [
  {
    title: "React Interfaces",
    description:
      "Clean, reusable components structured for long-term maintainability as your product grows.",
    skills: ["React", "JavaScript", "React Router"],
  },
  {
    title: "API Integration",
    description:
      "Connecting interfaces to live data—from dynamic lists and views to structured JSON responses.",
    skills: ["REST APIs", "JSON", "Dynamic Rendering"],
  },
  {
    title: "Responsive Design",
    description:
      "Consistent layouts and readable spacing across mobile phones, tablets, and desktop screens.",
    skills: ["HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Motion & Performance",
    description:
      "Subtle motion that supports visual hierarchy while keeping load times fast and smooth.",
    skills: ["CSS Animations", "AOS", "Vite"],
  },
];

const TOOLS = [
  { name: "Git", Icon: FaGitAlt },
  { name: "GitHub", Icon: FaGithub },
  { name: "Figma", Icon: FaFigma },
];

const ExpertiseSection = () => {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative isolate w-full overflow-hidden bg-[#050508] py-16 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 10% 25%, rgba(139,92,246,0.14) 0%, transparent 72%), radial-gradient(ellipse 55% 45% at 90% 80%, rgba(67,139,255,0.12) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-8">
        <header data-aos="fade-up" className="mb-10 sm:mb-14">
          <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#9BB8FF]">
            Expertise
          </p>
          <h2
            id="expertise-heading"
            className="font-display mt-1.5 text-2xl font-bold uppercase tracking-[0.14em] text-white sm:text-3xl lg:text-4xl"
          >
            What I Can Do
          </h2>
        </header>

        <ul>
          {AREAS.map((area) => (
            <li key={area.title} data-aos="fade-up">
              <article className="group relative grid grid-cols-1 gap-3 border-t border-white/10 py-7 md:grid-cols-2 md:gap-x-8 md:py-9 lg:grid-cols-12 lg:items-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-[-1px] h-[2px] w-16 bg-gradient-to-r from-[#E800FF] to-[#438BFF] transition-all duration-500 group-hover:w-full motion-reduce:transition-none"
                />
                <h3 className="font-display min-w-0 text-lg font-bold uppercase tracking-[0.1em] text-white transition-colors duration-300 group-hover:text-[#9BB8FF] sm:text-2xl md:row-span-2 lg:col-span-4 lg:row-span-1">
                  {area.title}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-white/75 lg:col-span-4">
                  {area.description}
                </p>
                <ul
                  aria-label={`${area.title} skills`}
                  className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90 lg:col-span-4 lg:justify-end"
                >
                  {area.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rotate-45 bg-[#D946EF]"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>

        <aside aria-label="Daily tools" data-aos="fade-up">
          <div className="group relative flex flex-col gap-3 border-y border-white/10 py-5 sm:flex-row sm:items-center sm:justify-between">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-[-1px] h-[2px] w-16 bg-gradient-to-r from-[#E800FF] to-[#438BFF] transition-all duration-500 group-hover:w-full motion-reduce:transition-none"
            />
            <p
              aria-hidden="true"
              className="text-xs uppercase tracking-[0.2em] text-white/60"
            >
              Daily tools
            </p>
            <ul
              aria-label="Daily tools"
              className="font-display flex flex-wrap gap-x-8 gap-y-3 text-sm font-bold uppercase tracking-[0.18em] text-[#9BB8FF]"
            >
              {TOOLS.map(({ name, Icon }) => (
                <li
                  key={name}
                  className="flex items-center gap-2.5 transition-colors duration-300 hover:text-white"
                >
                  <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[#D946EF]" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default ExpertiseSection;