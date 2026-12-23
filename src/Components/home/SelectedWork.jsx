import { Link } from "react-router-dom";

const STYLES = `
@keyframes work-arrow { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(6px); } }
.work-arrow { animation: work-arrow 1.2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .work-arrow { animation: none; } }
`;

const unsplash = (id, width, height) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=75`;

const PROJECTS = [
  {
    id: 1,
    number: "01",
    category: "Web Application",
    title: "SaaS Analytics Dashboard",
    desktopImage: unsplash("photo-1551288049-bebda4e38f71", 1200, 750),
    mobileImage: unsplash("photo-1460925895917-afdab827c52f", 450, 950),
    problem:
      "Teams struggled to read dense metrics quickly across mobile and desktop screens.",
    solution:
      "Built a modular React dashboard with clear visual hierarchy, fast filtering, and responsive grids.",
    result: "",
    tags: ["React", "Tailwind CSS", "Responsive UI"],
    caseStudyUrl: "",
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    id: 2,
    number: "02",
    category: "E-Commerce Experience",
    title: "Modern Storefront Redesign",
    desktopImage: unsplash("photo-1441986300917-64674bd600d8", 1200, 750),
    mobileImage: unsplash("photo-1441984904996-e0b6ba687e04", 450, 950),
    problem:
      "Slow page loads and cluttered product layouts were hurting browsing flow on smaller devices.",
    solution:
      "Rebuilt the front-end with reusable components, optimized state handling, and clean card systems.",
    result: "",
    tags: ["React", "Vite", "UI Systems"],
    caseStudyUrl: "",
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    id: 3,
    number: "03",
    category: "Brand & Product Site",
    title: "Interactive Landing Platform",
    desktopImage: unsplash("photo-1467232004584-a241de8bcf5d", 1200, 750),
    mobileImage: unsplash("photo-1498050108023-c5249f4df085", 450, 950),
    problem:
      "Static marketing pages failed to highlight product value or guide visitors toward action.",
    solution:
      "Designed and coded smooth scroll reveals, clear CTA hierarchy, and balanced dark-theme contrast.",
    result: "",
    tags: ["React", "CSS Animations", "UX Polish"],
    caseStudyUrl: "",
    liveUrl: "#",
    codeUrl: "#",
  },
];

const PRIMARY_BUTTON_BORDER = {
  borderTop: "1.5px solid #E800FF",
  borderBottom: "1.5px solid #438BFF",
  borderLeft: "4px solid #E800FF",
  borderRight: "1px solid rgba(67,139,255,0.45)",
};

const BUTTON_CLASS =
  "px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BB8FF]";

const fallbackTo = (seed, width, height) => (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = `https://picsum.photos/seed/${seed}/${width}/${height}`;
};

const ProjectPreview = ({ project, isReversed }) => (
  <div className="group relative w-full pb-6 sm:pb-8">
    <div
      className={`w-[90%] overflow-hidden rounded-lg border border-white/15 bg-[#0B0D14] shadow-[0_18px_50px_rgba(139,92,246,0.2)] ${
        isReversed ? "ml-auto" : "mr-auto"
      }`}
    >
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#E800FF]" />
        <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
        <span className="h-2 w-2 rounded-full bg-[#438BFF]" />
      </div>
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={project.desktopImage}
          alt={`${project.title} on desktop`}
          loading="lazy"
          onError={fallbackTo(`desktop-${project.id}`, 1200, 750)}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
    </div>

    <div
      className={`absolute bottom-0 aspect-[9/19] w-[22%] overflow-hidden rounded-[14px] border-[3px] border-[#1B1E2B] bg-[#0B0D14] shadow-[0_14px_35px_rgba(0,0,0,0.75)] ring-1 ring-white/20 sm:rounded-[22px] sm:border-4 ${
        isReversed ? "left-0" : "right-0"
      }`}
    >
      <img
        src={project.mobileImage}
        alt={`${project.title} on mobile`}
        loading="lazy"
        onError={fallbackTo(`mobile-${project.id}`, 450, 950)}
        className="h-full w-full object-cover object-top"
      />
    </div>
  </div>
);

const SelectedWork = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative isolate w-full overflow-hidden bg-[#050508] py-16 text-white sm:py-24"
    >
      <style>{STYLES}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 85% 20%, rgba(139,92,246,0.12) 0%, transparent 72%), radial-gradient(ellipse 55% 45% at 15% 78%, rgba(67,139,255,0.12) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-8">
        <div
          data-aos="fade-up"
          className="mb-12 flex flex-col justify-between gap-4 sm:mb-20 md:flex-row md:items-end"
        >
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#9BB8FF]">
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="font-display mt-1.5 text-2xl font-bold uppercase tracking-[0.14em] text-white sm:text-3xl lg:text-4xl"
            >
              Design. Build. Solve.
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-white/65 sm:text-sm">
            A closer look at how I approach real front-end challenges, from the problem behind each
            interface to the React architecture that solves it.
          </p>
        </div>

        <div className="flex flex-col gap-20 sm:gap-28">
          {PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={project.id}
                className="mx-auto grid w-full max-w-2xl grid-cols-1 items-center gap-8 lg:max-w-none lg:grid-cols-12 lg:gap-12"
              >
                <div
                  data-aos="fade-up"
                  className={`min-w-0 lg:col-span-7 ${isReversed ? "lg:order-2" : ""}`}
                >
                  <ProjectPreview project={project} isReversed={isReversed} />
                </div>

                <div
                  data-aos="fade-up"
                  data-aos-delay="120"
                  className="flex min-w-0 flex-col gap-4 lg:col-span-5"
                >
                  <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em]">
                    <span className="font-mono text-[#D946EF]">{project.number}</span>
                    <span className="h-px w-8 bg-white/20" />
                    <span className="text-[#9BB8FF]">{project.category}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold uppercase tracking-[0.1em] text-white sm:text-2xl">
                    {project.title}
                  </h3>

                  <dl className="space-y-3 text-sm leading-relaxed">
                    <div>
                      <dt className="font-semibold uppercase tracking-[0.08em] text-white">
                        Problem
                      </dt>
                      <dd className="text-white/75">{project.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold uppercase tracking-[0.08em] text-white">
                        What I built
                      </dt>
                      <dd className="text-white/75">{project.solution}</dd>
                    </div>
                    {project.result && (
                      <div>
                        <dt className="font-semibold uppercase tracking-[0.08em] text-[#9BB8FF]">
                          Result
                        </dt>
                        <dd className="text-white/85">{project.result}</dd>
                      </div>
                    )}
                  </dl>

                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/75"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-2 flex flex-wrap gap-3">
                    {project.caseStudyUrl && (
                      <a
                        href={project.caseStudyUrl}
                        className={`${BUTTON_CLASS} bg-[#0B0D14]/90 text-white hover:bg-[#121626]`}
                        style={PRIMARY_BUTTON_BORDER}
                      >
                        View Case Study
                      </a>
                    )}
                    <a
                      href={project.liveUrl}
                      className={`${BUTTON_CLASS} bg-[#0B0D14]/90 text-white/95 hover:bg-[#121626]`}
                      style={PRIMARY_BUTTON_BORDER}
                    >
                      Live Preview
                    </a>
                    <a
                      href={project.codeUrl}
                      className={`${BUTTON_CLASS} border border-white/15 text-white/80 hover:border-[#438BFF]/60 hover:text-white`}
                    >
                      Source Code
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div data-aos="fade-up" className="mt-16 flex justify-center sm:mt-24">
          <Link
            to="/projects"
            className={`${BUTTON_CLASS} inline-flex w-full items-center justify-center gap-3 bg-[#0B0D14]/90 py-3.5 text-white hover:bg-[#121626] sm:w-auto sm:px-8 sm:text-[11px]`}
            style={PRIMARY_BUTTON_BORDER}
          >
            View More Projects
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="work-arrow h-4 w-4 shrink-0 text-[#D946EF]"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;