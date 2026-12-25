import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import cvPdf from "../../assets/Jana_Sami_Darwish_CV.pdf";

const logoFiles = import.meta.glob("../../assets/images/logo.{png,webp,svg}", {
  eager: true,
  import: "default",
});
const LogoImage = Object.values(logoFiles)[0];

const NAV_ITEMS = [
  { label: "Home", href: "#home", theme: "dark" },
  { label: "Projects", href: "#projects", theme: "dark" },
  { label: "Services", href: "#services", theme: "dark" },
  { label: "Process", href: "#process", theme: "dark" },
  { label: "Contact", href: "#contact", theme: "dark" },
];

const BUTTON_BORDER = {
  borderTop: "1.5px solid #E800FF",
  borderBottom: "1.5px solid #438BFF",
  borderLeft: "4px solid #E800FF",
  borderRight: "1px solid rgba(67,139,255,0.45)",
};

const GRADIENT = "linear-gradient(90deg, #D946EF 0%, #8B5CF6 50%, #438BFF 100%)";

const Navbar = ({ minimal = false, hideCv = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isOverLight, setIsOverLight] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    if (minimal) {
      setMenuOpen(false);
      setActiveSection("");
      setIsOverLight(false);
    }

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (minimal) {
        setActiveSection("");
        setIsOverLight(false);
        return;
      }

      const match = NAV_ITEMS.find((item) => {
        const rect = document.getElementById(item.href.slice(1))?.getBoundingClientRect();
        return rect && rect.top <= 90 && rect.bottom >= 90;
      });
      setActiveSection(match?.href ?? "");
      setIsOverLight(currentY > 80 && match?.theme === "light");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [minimal]);

  useEffect(() => {
    if (!menuOpen && !cvModalOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setCvModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen, cvModalOpen]);

  const handleNavigate = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOpenCvModal = (e) => {
    e.preventDefault();
    setCvModalOpen(true);
  };

  const handleConfirmDownload = () => {
    const link = document.createElement("a");
    link.href = cvPdf;
    link.download = "Jana_Sami_Darwish_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setCvModalOpen(false);
    setMenuOpen(false);
  };

  const isLight = isOverLight && !menuOpen && !minimal;

  const headerSurfaceClass = isLight
    ? "border-b border-black/10 bg-white/75 text-[#090A10] backdrop-blur-md shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
    : scrolled || (menuOpen && !minimal)
      ? "border-b border-white/10 bg-[#050508]/85 text-white backdrop-blur-md shadow-[0_8px_30px_rgba(76,29,149,0.16)]"
      : "bg-transparent text-white";

  const cvClass = isLight
    ? "bg-white/90 text-[#090A10] hover:bg-[#F3E8FF]"
    : "bg-[#0B0D14]/90 text-white hover:bg-[#121626]";

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${headerSurfaceClass}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-8">
          <div className="flex items-center gap-10 xl:gap-20">
            {minimal ? (
              <Link
                to="/"
                className="flex shrink-0 items-center py-1 transition-transform duration-300 hover:scale-105"
              >
                {LogoImage ? (
                  <img
                    src={LogoImage}
                    alt="Jana Darwish Logo"
                    className="h-9 w-auto object-contain sm:h-11"
                    style={{
                      filter:
                        "drop-shadow(0 4px 12px rgba(0,0,0,0.92)) drop-shadow(0 0 18px rgba(0,0,0,0.85))",
                    }}
                  />
                ) : (
                  <span className="font-display text-lg font-bold tracking-[0.2em]">JD</span>
                )}
              </Link>
            ) : (
              <a
                href="#home"
                onClick={(e) => handleNavigate(e, "#home")}
                className="flex shrink-0 items-center py-1 transition-transform duration-300 hover:scale-105"
              >
                {LogoImage ? (
                  <img
                    src={LogoImage}
                    alt="Jana Darwish Logo"
                    className="h-9 w-auto object-contain sm:h-11"
                    style={{
                      filter:
                        "drop-shadow(0 4px 12px rgba(0,0,0,0.92)) drop-shadow(0 0 18px rgba(0,0,0,0.85))",
                    }}
                  />
                ) : (
                  <span className="font-display text-lg font-bold tracking-[0.2em]">JD</span>
                )}
              </a>
            )}

            {!minimal && (
              <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavigate(e, item.href)}
                      className={`group relative flex items-center gap-2 py-1 text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                        isActive ? "font-semibold" : "font-medium opacity-80 hover:opacity-100"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 bg-[#D946EF] transition-all duration-300 ${
                          isActive
                            ? "scale-100 opacity-100 shadow-[0_0_10px_#D946EF]"
                            : "scale-0 opacity-0 group-hover:scale-75 group-hover:opacity-70"
                        }`}
                      />
                      <span>{item.label}</span>
                      <span
                        className={`absolute bottom-0 left-0 h-[2px] transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                        style={{ background: GRADIENT, boxShadow: "0 0 12px rgba(217,70,239,0.55)" }}
                      />
                    </a>
                  );
                })}
              </nav>
            )}
          </div>

          <div className="flex items-center gap-3">
            {minimal && (
              <Link
                to="/"
                className="border border-white/15 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 hover:border-[#438BFF]/60 hover:text-white"
              >
                Back to Home
              </Link>
            )}

            {!hideCv && (
              <a
                href={cvPdf}
                download="Jana_Sami_Darwish_CV.pdf"
                onClick={handleOpenCvModal}
                className={`cursor-pointer px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-300 lg:px-5 lg:text-[11px] lg:tracking-[0.2em] ${cvClass}`}
                style={BUTTON_BORDER}
              >
                <span className="lg:hidden">CV</span>
                <span className="hidden lg:inline">Download CV</span>
              </a>
            )}

            {!minimal && (
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle Menu"
                aria-expanded={menuOpen}
                className="flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 lg:hidden"
              >
                <span
                  className={`h-[1.5px] w-6 transition-all duration-300 ${
                    isLight ? "bg-[#090A10]" : "bg-white"
                  } ${menuOpen ? "translate-y-[3.75px] rotate-45" : ""}`}
                />
                <span
                  className={`h-[1.5px] w-6 bg-[#D946EF] transition-all duration-300 ${
                    menuOpen ? "-translate-y-[3.75px] -rotate-45" : ""
                  }`}
                />
              </button>
            )}
          </div>
        </div>

        {!minimal && (
          <div
            className={`absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto bg-[#050508] px-6 pb-8 pt-4 text-white transition-all duration-300 sm:h-[calc(100dvh-5rem)] sm:px-12 lg:hidden ${
              menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
            }`}
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 80% 45% at 0% 0%, rgba(67,139,255,0.24), transparent 100%), radial-gradient(ellipse 80% 45% at 100% 100%, rgba(139,92,246,0.3), transparent 100%)",
              }}
            />

            <nav className="relative my-auto flex w-full flex-col">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavigate(e, item.href)}
                    className={`relative flex items-center justify-between border-b border-white/10 py-5 transition-all duration-500 motion-reduce:transition-none ${
                      menuOpen ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"
                    }`}
                    style={{ transitionDelay: menuOpen ? `${80 + idx * 60}ms` : "0ms" }}
                  >
                    <span
                      className={`font-display text-2xl font-bold uppercase tracking-[0.2em] sm:text-3xl ${
                        isActive ? "text-white" : "text-white/70"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`h-2 w-2 ${
                        isActive ? "bg-[#D946EF] shadow-[0_0_12px_#D946EF]" : "bg-[#438BFF]/50"
                      }`}
                    />
                    {isActive && (
                      <span
                        className="absolute -bottom-px left-0 h-[2px] w-1/3"
                        style={{ background: GRADIENT }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {cvModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          onClick={() => setCvModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={BUTTON_BORDER}
            className="relative w-full max-w-md bg-[#0B0D14] p-6 text-white shadow-[0_20px_50px_rgba(139,92,246,0.28)]"
          >
            <div className="mb-3 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#E800FF]" />
              <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
              <span className="h-2 w-2 rounded-full bg-[#438BFF]" />
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9BB8FF]">
              Curriculum Vitae
            </p>
            <h2
              id="cv-modal-title"
              className="font-display mt-1 text-lg font-bold uppercase tracking-[0.1em] text-white"
            >
              Download Resume?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/75">
              Do you want to download <span className="font-mono text-white">Jana_Sami_Darwish_CV.pdf</span>?
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setCvModalOpen(false)}
                className="cursor-pointer border border-white/15 bg-white/[0.03] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75 transition-colors duration-300 hover:border-[#438BFF]/60 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDownload}
                style={BUTTON_BORDER}
                className="cursor-pointer bg-[#121626] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#192038]"
              >
                Download
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;