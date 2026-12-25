import { FaArrowUp, FaFacebookF, FaGithub, FaInstagram } from "react-icons/fa6";

const logoFiles = import.meta.glob("../../assets/images/logo.{png,webp,svg}", {
  eager: true,
  import: "default",
});
const LogoImage = Object.values(logoFiles)[0];

const QUICK_LINKS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/jdarwish213-star", Icon: FaGithub },
  { label: "Facebook", href: "https://www.facebook.com/share/1EERXiXSDN/", Icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com/jana_.darwesh?dmpr=MWZybnVhajJzdm8xZA=", Icon: FaInstagram },
];

const BUTTON_BORDER = {
  borderTop: "1.5px solid #E800FF",
  borderBottom: "1.5px solid #438BFF",
  borderLeft: "4px solid #E800FF",
  borderRight: "1px solid rgba(67,139,255,0.45)",
};

const SHAPE = "[clip-path:polygon(28%_0,100%_0,100%_72%,72%_100%,0_100%,0_28%)]";

const Polygon = ({ children }) => (
  <span
    className={`flex h-11 w-11 bg-gradient-to-br from-[#E800FF] to-[#438BFF] p-[1.5px] ${SHAPE}`}
  >
    <span
      className={`flex h-full w-full items-center justify-center bg-[#0B0D14] transition-colors duration-300 group-hover:bg-transparent ${SHAPE}`}
    >
      {children}
    </span>
  </span>
);

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9BB8FF]";

const scrollTo = (event, id) => {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth" });
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const sectionHref = (id) => `${import.meta.env.BASE_URL}#${id}`;

const Footer = () => (
  <footer
    aria-labelledby="footer-heading"
    className="relative isolate flex w-full flex-col overflow-hidden border-t-[2.5px] border-[#E800FF] bg-[#050508] text-white shadow-[0_-6px_28px_rgba(232,0,255,0.22)] lg:min-h-[60svh]"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        background:
          "radial-gradient(ellipse 55% 55% at 10% 15%, rgba(232,0,255,0.12) 0%, transparent 72%), radial-gradient(ellipse 55% 55% at 90% 85%, rgba(67,139,255,0.14) 0%, transparent 72%)",
      }}
    />

    <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-2 content-center items-center gap-x-4 gap-y-8 px-5 py-9 sm:px-8 lg:grid-cols-[1fr_auto_auto] lg:gap-x-14">
      <div className="col-span-2 lg:col-span-1">
        <h2
          id="footer-heading"
          className="font-display text-[clamp(1.6rem,4.5vw,3.75rem)] font-bold uppercase leading-[1.12] tracking-[0.04em]"
        >
          <span className="block">Have a project</span>{" "}
          <span className="block">in mind?</span>{" "}
          <span className="block bg-gradient-to-r from-[#E800FF] via-[#8B5CF6] to-[#438BFF] bg-clip-text text-transparent">
            Let&apos;s build it.
          </span>
        </h2>

        <a
          href={sectionHref("contact")}
          onClick={(event) => scrollTo(event, "contact")}
          style={BUTTON_BORDER}
          className={`mt-6 inline-block bg-[#0B0D14]/90 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/95 transition-colors duration-300 hover:bg-[#121626] hover:text-white ${FOCUS}`}
        >
          Start a project
        </a>
      </div>

      <div className="order-last flex justify-center lg:order-none">
        {LogoImage ? (
          <img
            src={LogoImage}
            alt="Jana Darwish, Front-End Developer"
            loading="lazy"
            className="max-h-40 w-full max-w-[9rem] object-contain drop-shadow-[0_0_28px_rgba(232,0,255,0.35)] sm:max-w-[12rem] lg:max-h-64 lg:w-56"
          />
        ) : (
          <span className="font-display text-5xl font-bold tracking-[0.15em] text-[#9BB8FF]">
            JD
          </span>
        )}
      </div>

      <nav aria-label="Footer" className="border-l border-white/10 pl-5 lg:pl-10">
        <ul className="space-y-1">
          {QUICK_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={sectionHref(id)}
                onClick={(event) => scrollTo(event, id)}
                className={`group inline-flex items-center gap-3 py-1 text-sm text-white/70 transition-colors hover:text-white ${FOCUS}`}
              >
                <span
                  aria-hidden="true"
                  className="h-px w-3 bg-[#D946EF] transition-all duration-300 group-hover:w-7"
                />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>

    <div className="border-t border-white/10">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-4 sm:px-8">
        <ul aria-label="Social profiles" className="flex gap-2">
          {SOCIAL_LINKS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label={`Jana Darwish on ${label}`}
                className={`group block text-[#9BB8FF] transition duration-300 hover:-translate-y-1 hover:text-white motion-reduce:transform-none ${FOCUS}`}
              >
                <Polygon>
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </Polygon>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className={`group block cursor-pointer text-[#D946EF] transition duration-300 hover:-translate-y-1 hover:text-white motion-reduce:transform-none sm:order-last ${FOCUS}`}
        >
          <Polygon>
            <FaArrowUp aria-hidden="true" />
          </Polygon>
        </button>

        <p className="w-full text-center text-xs text-white/55 sm:w-auto">
          <small className="text-xs">
            © <time dateTime={String(new Date().getFullYear())}>{new Date().getFullYear()}</time>{" "}
            Jana Darwish. All rights reserved.
          </small>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;