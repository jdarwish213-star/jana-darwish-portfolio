import { useEffect } from "react";
import { Link } from "react-router-dom";

const Projects = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <section className="flex min-h-[100svh] w-full flex-col items-center justify-center gap-5 bg-[#050508] px-4 text-center text-white">
      <h1 className="font-display text-2xl font-bold uppercase tracking-[0.14em] sm:text-4xl">
        All Projects
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-white/65">
        More projects are coming soon.
      </p>
      <Link
        to="/"
        className="border border-white/15 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 hover:border-[#438BFF]/60 hover:text-white"
      >
        Back to Home
      </Link>
    </section>
  );
};

export default Projects;