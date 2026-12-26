import { useEffect, useRef, useState } from "react";
import Alhallaj from "../assets/images/ALhallaj.webp";
import AlhallajMobile from "../assets/images/alhallaj-mobile.webp";
import Nexora from "../assets/images/Nexora.webp";
import NexoraMobile from "../assets/images/nexora-mobile.webp";
import Snapaholic from "../assets/images/Snapaholic.webp";
import SnapaholicMobile from "../assets/images/snapaholic-mobile.webp";
import Rawasi from "../assets/images/Rwasi.webp";
import Kmc from "../assets/images/kmc.webp";
import Youtube from "../assets/images/youtube.webp";
import YoutubeMobile from "../assets/images/youtube-mobile.webp";
import KmcMobile from "../assets/images/kmc-mobile.webp";
import RawasiMobile from "../assets/images/rawasi-mobile.webp";

const CATEGORIES = ["All", "E-Commerce", "EdTech", "Food & Ordering", "Real Estate", "Web Apps"];
const PAGE_SIZE = 3;

const PROJECTS_LIST = [
  {
    id: 1,
    number: "01",
    categoryLabel: "Real Estate",
    categories: ["Real Estate"],
    title: "Rawasi Gulf Real Estate",
    summary:
      "Gulf real estate web platform presenting residential and commercial properties with clear listing structure, key property details, and responsive browsing.",
    desktopImage: Rawasi,
    mobileImage: RawasiMobile,
    tags: ["React", "Real Estate UI", "Responsive Design"],
    liveUrl: "https://rawasi-eta.vercel.app/",
  },
  {
    id: 2,
    number: "02",
    categoryLabel: "UI Showcase",
    categories: [],
    title: "YouTube UI Clone",
    summary:
      "Custom front-end recreation of YouTube's video browsing interface with structured feed cards, clear hierarchy, and responsive layout adaptation.",
    desktopImage: Youtube,
    mobileImage: YoutubeMobile,
    tags: ["React", "UI Clone", "Responsive UI"],
    liveUrl: "https://jdarwish213-star.github.io/youtube-ui-clone/",
  },
  {
    id: 3,
    number: "03",
    categoryLabel: "Clinic & Wellness",
    categories: [],
    title: "KMC Aesthetic & Wellness Center",
    summary:
      "Web interface for an aesthetic and wellness center presenting core treatments—including laser sessions and skin care—in a clear, responsive layout.",
    desktopImage: Kmc,
    mobileImage: KmcMobile,
    tags: ["React", "Aesthetic Clinic UI", "Responsive Design"],
    liveUrl: "https://jdarwish213-star.github.io/kmc-clinic/",
  },
  {
    id: 4,
    number: "04",
    categoryLabel: "EdTech",
    categories: ["EdTech", "Web Apps"],
    title: "Nexora Learning Platform",
    summary:
      "Learner-focused platform with clear navigation and course cards highlighting instructor, duration, and payment options.",
    desktopImage: Nexora,
    mobileImage: NexoraMobile,
    tags: ["React", "Course Cards", "Learning UX"],
    liveUrl: "https://nexora-elearning-platform.jdarwish213.workers.dev/",
  },
  {
    id: 5,
    number: "05",
    categoryLabel: "E-Commerce",
    categories: ["E-Commerce", "Web Apps"],
    title: "Snapaholic Beauty Store",
    summary:
      "Responsive beauty storefront with smooth category browsing, clean product cards, and mobile-first flow.",
    desktopImage: Snapaholic,
    mobileImage: SnapaholicMobile,
    tags: ["React", "Tailwind CSS", "Responsive UI"],
    liveUrl: "https://snapaholic-shop-chi.vercel.app/",
  },
  {
    id: 6,
    number: "06",
    categoryLabel: "Food & Ordering",
    categories: ["Food & Ordering"],
    title: "Alhallaj Sweets Platform",
    summary:
      "Fast ordering interface designed for high order volume, organized sweet items, and effortless navigation.",
    desktopImage: Alhallaj,
    mobileImage: AlhallajMobile,
    tags: ["React", "Tailwind CSS", "Ordering UX"],
    liveUrl: "https://alhallaj-sweets-portfolio.jdarwish213.workers.dev/",
  },
];

const PRIMARY_BUTTON_BORDER = {
  borderTop: "1.5px solid #E800FF",
  borderBottom: "1.5px solid #438BFF",
  borderLeft: "4px solid #E800FF",
  borderRight: "1px solid rgba(67,139,255,0.45)",
};

const STYLES = `
@keyframes timelinePulse {
  0%, 100% { opacity: 0.7; box-shadow: 0 0 12px rgba(232, 0, 255, 0.55); }
  50%      { opacity: 1; box-shadow: 0 0 22px rgba(67, 139, 255, 0.9); }
}
.timeline-beam {
  animation: timelinePulse 3.2s ease-in-out infinite;
}
.outline-word {
  color: transparent;
  -webkit-text-stroke: 1.5px #8B5CF6;
  background: linear-gradient(to right, #E800FF, #8B5CF6, #438BFF) bottom / 100% var(--fill, 0%) no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
}
@media (prefers-reduced-motion: reduce) {
  .timeline-beam { animation: none; }
  .outline-word { background-size: 100% 100%; }
}
`;

const DeviceMockup = ({ project }) => (
  <figure className="group relative m-0 w-full pb-7 sm:pb-9">
    <div
      className="mr-auto w-[88%] lg:w-[95%] overflow-hidden rounded-lg border border-white/15 bg-[#0B0D14] shadow-[0_16px_42px_rgba(139,92,246,0.2)]"
      style={{
        borderLeft: "4px solid #E800FF",
      }}
    >
      <div
        aria-hidden="true"
        className="flex items-center gap-1.5 border-b border-white/10 px-3 py-1.5"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#E800FF]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#438BFF]" />
      </div>

      <div className="aspect-[16/10] max-h-52 w-full overflow-hidden bg-[#06080F] lg:max-h-72">
        <img
          src={project.desktopImage}
          alt={`${project.title} desktop interface preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
    </div>

    <div className="absolute -bottom-2 right-0 aspect-[9/19] w-[23%] overflow-hidden rounded-[13px] border-[3px] border-white/15 bg-[#0B0D14] shadow-[0_16px_42px_rgba(139,92,246,0.2)] sm:-bottom-3 sm:rounded-[18px] sm:border-[3.5px] lg:w-[24%]">
      <img
        src={project.mobileImage}
        alt={`${project.title} mobile interface preview`}
        loading="lazy"
        className="h-full w-full object-cover object-top"
      />
    </div>
  </figure>
);

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [page, setPage] = useState(0);
  const timelineRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((item) => item.categories.includes(selectedCategory));

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);

  const visibleProjects =
    selectedCategory === "All"
      ? filteredProjects.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE)
      : filteredProjects;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      timelineRef.current?.querySelectorAll(".outline-word").forEach((word) => {
        const progress = (height * 0.85 - word.getBoundingClientRect().top) / (height * 0.45);
        word.style.setProperty("--fill", `${Math.min(1, Math.max(0, progress)) * 100}%`);
      });
    };
    const requestUpdate = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [selectedCategory, safePage]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setPage(0);
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (safePage + 1 < totalPages) {
      setPage((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = (e) => {
    e.preventDefault();
    if (safePage > 0) {
      setPage((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section
      aria-labelledby="all-projects-heading"
      className="relative isolate min-h-[100svh] w-full overflow-hidden bg-[#050508] py-16 text-white sm:py-24"
    >
      <style>{STYLES}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 85% 15%, rgba(139,92,246,0.14) 0%, transparent 72%), radial-gradient(ellipse 55% 45% at 15% 80%, rgba(67,139,255,0.14) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
        <header
          data-aos="fade-up"
          className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#9BB8FF]">
              Archive &amp; Builds
            </p>
            <h1
              id="all-projects-heading"
              className="font-display mt-2 text-2xl font-bold uppercase tracking-[0.14em] text-white sm:text-4xl"
            >
              All Projects
            </h1>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-white/65 sm:text-sm">
            A curated timeline of live builds and interfaces showcasing responsive layout work,
            structured content, and React implementations.
          </p>
        </header>

        <nav
          aria-label="Project categories"
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
        >
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`cursor-pointer px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isActive
                      ? "bg-[#121626] text-white"
                      : "border border-white/15 bg-white/[0.02] text-white/70 hover:border-[#438BFF]/60 hover:text-white"
                  }`}
                  style={isActive ? PRIMARY_BUTTON_BORDER : undefined}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </nav>

        <div ref={timelineRef} className="relative scroll-mt-24 py-2">
          <div
            aria-hidden="true"
            className="timeline-beam pointer-events-none absolute bottom-0 left-3 top-0 w-[2px] -translate-x-1/2 lg:left-1/2"
            style={{
              background:
                "linear-gradient(to bottom, transparent 0%, #E800FF 18%, #8B5CF6 50%, #438BFF 82%, transparent 100%)",
            }}
          />

          <div className="flex flex-col gap-6 lg:gap-7">
            {visibleProjects.map((project, index) => {
              const isLeft = index % 2 === 0;

              return (
                <article
                  key={project.id}
                  aria-labelledby={`project-title-${project.id}`}
                  className="relative grid grid-cols-1 items-center lg:grid-cols-2"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-3 top-7 z-20 h-3 w-3 -translate-x-1/2 rounded-full border border-white/80 lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2 ${
                      isLeft
                        ? "bg-[#E800FF] shadow-[0_0_14px_#E800FF]"
                        : "bg-[#438BFF] shadow-[0_0_14px_#438BFF]"
                    }`}
                  />

                  <div
                    aria-hidden="true"
                    className={`hidden lg:row-start-1 lg:flex lg:h-full lg:items-center lg:justify-center ${
                      isLeft ? "lg:col-start-2" : "lg:col-start-1"
                    }`}
                  >
                    <div className="text-center">
                      <span className="font-display block text-xl font-bold tracking-[0.4em] text-[#D946EF]">
                        {project.number}
                      </span>
                      <span className="outline-word font-display mt-3 block text-[clamp(2.5rem,4.6vw,4rem)] font-bold uppercase leading-[1.1] tracking-[0.04em]">
                        {project.categoryLabel.split(" ").map((word) => (
                          <span key={word} className="block">
                            {word}
                          </span>
                        ))}
                      </span>
                      <span className="mx-auto mt-5 block h-[3px] w-20 bg-gradient-to-r from-[#E800FF] to-[#438BFF]" />
                    </div>
                  </div>

                  <div
                    data-aos={isLeft ? "fade-right" : "fade-left"}
                    className={`group relative ml-9 max-w-lg lg:ml-0 lg:row-start-1 lg:w-full lg:max-w-none ${
                      isLeft
                        ? "lg:col-start-1 lg:pr-10"
                        : "lg:col-start-2 lg:pl-10"
                    }`}
                  >
                    <DeviceMockup project={project} />

                    <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-[10px] uppercase tracking-[0.2em] lg:sr-only">
                      <span
                        className="font-mono"
                        style={{ color: isLeft ? "#E800FF" : "#438BFF" }}
                      >
                        {project.number}
                      </span>
                      <span className="h-px w-6 bg-white/20" />
                      <span className="text-[#9BB8FF]">{project.categoryLabel}</span>
                    </div>

                    <h2
                      id={`project-title-${project.id}`}
                      className="font-display mt-1 text-sm font-bold uppercase tracking-[0.08em] text-white sm:text-base"
                    >
                      {project.title}
                    </h2>

                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      {project.summary}
                    </p>

                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-white/75"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-2.5 flex items-center gap-3">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center bg-[#0B0D14]/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#121626]"
                          style={PRIMARY_BUTTON_BORDER}
                        >
                          Live Preview
                        </a>
                      ) : (
                        <span className="border border-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                          Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {selectedCategory === "All" && totalPages > 1 && (
            <nav
              aria-label="Projects pagination"
              className="mt-10 flex items-center justify-center gap-3"
            >
              {safePage > 0 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="cursor-pointer border border-white/15 bg-[#0B0D14]/90 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 hover:border-[#438BFF]/60 hover:text-white"
                >
                  Previous
                </button>
              )}

              {safePage + 1 < totalPages && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex cursor-pointer items-center gap-2 bg-[#0B0D14]/90 px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#121626]"
                  style={PRIMARY_BUTTON_BORDER}
                >
                  Next
                  <span aria-hidden="true" className="text-[#D946EF]">
                    →
                  </span>
                </button>
              )}
            </nav>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;