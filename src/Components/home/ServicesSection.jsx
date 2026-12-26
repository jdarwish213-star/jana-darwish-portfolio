import { useState } from "react";
import {
  FaShoppingBag,
  FaBookOpen,
  FaCode,
  FaLayerGroup,
  FaRocket,
  FaServer,
} from "react-icons/fa";

const SERVICES = [
  {
    id: "landing-pages",
    title: "Landing Pages",
    brief: "Focused launch pages",
    description:
      "Clear layouts and responsive sections built to present offers and drive inquiries.",
    side: "left",
    Icon: FaRocket,
  },
  {
    id: "ecommerce-stores",
    title: "E-Commerce Stores",
    brief: "Product & catalog UI",
    description:
      "Organized product grids, category flows, and mobile-ready shopping views.",
    side: "left",
    Icon: FaShoppingBag,
  },
  {
    id: "web-platforms",
    title: "Web Platforms & Apps",
    brief: "Modular React builds",
    description:
      "Reusable React components and predictable state structure that scale cleanly.",
    side: "left",
    Icon: FaLayerGroup,
  },
  {
    id: "editorial-experiences",
    title: "Editorial & Interactive",
    brief: "Typography & motion",
    description:
      "Distinctive visual hierarchy, smooth transitions, and subtle interactive details.",
    side: "right",
    Icon: FaBookOpen,
  },
  {
    id: "frontend-integration",
    title: "Front-End & Integration",
    brief: "APIs, forms & UI states",
    description:
      "Translating designs into React interfaces with form validation and live data hooks.",
    side: "right",
    Icon: FaCode,
  },
  {
    id: "seo-deployment",
    title: "SEO & Deployment",
    brief: "Metadata & live release",
    description:
      "Semantic markup, clean metadata, performance checks, and smooth production deploys.",
    side: "right",
    Icon: FaServer,
  },
];

const ServiceCard = ({ service, focusedId, setFocusedId, index }) => {
  const isFocused = service.id === focusedId;
  const Icon = service.Icon;
  const isLeft = service.side === "left";

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFocusedId(service.id);
    }
  };

  return (
    <li
      className="min-w-0"
      data-aos="fade-up"
      data-aos-delay={80 + index * 70}
      data-aos-duration="700"
      data-aos-anchor-placement="top-bottom"
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isFocused}
        onClick={() => setFocusedId(service.id)}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setFocusedId(service.id)}
        onFocus={() => setFocusedId(service.id)}
        style={{
          borderColor: isFocused
            ? "rgba(67,139,255,0.65)"
            : "rgba(255,255,255,0.13)",
          borderLeftColor: isLeft
            ? isFocused
              ? "#E800FF"
              : "rgba(232,0,255,0.45)"
            : "rgba(255,255,255,0.13)",
          borderRightColor: !isLeft
            ? isFocused
              ? "#438BFF"
              : "rgba(67,139,255,0.45)"
            : "rgba(255,255,255,0.13)",
          boxShadow: isFocused
            ? isLeft
              ? "0 0 28px rgba(232,0,255,0.13)"
              : "0 0 28px rgba(67,139,255,0.16)"
            : "none",
        }}
        className="group relative w-full cursor-pointer overflow-hidden border bg-[#0B0D14]/95 text-left transition-all duration-300 hover:bg-[#101421] focus:outline-none"
      >
        <div className="flex h-7 items-center justify-between border-b border-white/10 bg-[#050508]/90 px-3">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 bg-[#E800FF]/80" />
            <span className="h-1.5 w-1.5 bg-[#438BFF]/80" />
            <span className="h-1.5 w-1.5 bg-white/25" />
          </div>

          <span className="h-1.5 w-1.5 bg-[#438BFF]" />
        </div>

        <div className="flex items-start gap-3 p-3.5 sm:p-4 lg:p-3.5 xl:p-4">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center border transition-all duration-300 ${
              isFocused
                ? "border-[#438BFF]/60 bg-[#438BFF]/10"
                : "border-white/10 bg-[#050508]"
            }`}
          >
            <Icon
              aria-hidden="true"
              className={`h-4 w-4 ${
                isLeft ? "text-[#D946EF]" : "text-[#9BB8FF]"
              }`}
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-display text-xs font-bold uppercase leading-relaxed tracking-[0.07em] text-white sm:text-sm">
              {service.title}
            </h3>

            <p
              className={`mt-1 text-xs font-semibold uppercase leading-relaxed tracking-[0.09em] ${
                isLeft ? "text-[#D946EF]" : "text-[#9BB8FF]"
              }`}
            >
              {service.brief}
            </p>

            <p className="mt-2 text-xs leading-[1.7] text-white/65 sm:text-[13px]">
              {service.description}
            </p>
          </div>
        </div>

        <div
          className={`h-[2px] w-full transition-all duration-300 ${
            isFocused
              ? "bg-gradient-to-r from-[#E800FF] to-[#438BFF]"
              : "bg-white/5"
          }`}
        />
      </div>
    </li>
  );
};

const ServicesSection = () => {
  const [focusedId, setFocusedId] = useState(SERVICES[0].id);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate w-full overflow-hidden bg-[#050508] py-16 text-white sm:py-20 lg:py-24"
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
          className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div data-aos="fade-right" data-aos-delay="80" data-aos-duration="750">
            <p className="font-display text-[11px] font-bold tracking-[0.12em] text-[#9BB8FF] sm:text-xs">
              Focused Front-End Scope
            </p>

            <h2
              id="services-heading"
              className="font-display mt-3 text-2xl font-bold uppercase tracking-[0.12em] text-white sm:text-3xl lg:text-4xl"
            >
              My Services
            </h2>
          </div>

          <p
            data-aos="fade-left"
            data-aos-delay="140"
            data-aos-duration="750"
            className="max-w-lg text-xs leading-[1.9] text-white/60 sm:text-sm"
          >
            From initial structure to production launch, I build responsive interfaces with clean
            React code and reliable interactions.
          </p>
        </header>

        <div className="relative mx-auto max-w-[1250px] lg:min-h-[590px] xl:min-h-[620px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 1250 620"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            fill="none"
          >
            <defs>
              <linearGradient
                id="radialServiceLeft"
                x1="625"
                y1="310"
                x2="345"
                y2="310"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#438BFF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#E800FF" stopOpacity="0.65" />
              </linearGradient>

              <linearGradient
                id="radialServiceRight"
                x1="625"
                y1="310"
                x2="905"
                y2="310"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#438BFF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#E800FF" stopOpacity="0.65" />
              </linearGradient>
            </defs>

            <path d="M555 265 L430 100 H345" stroke="url(#radialServiceLeft)" strokeWidth="1.5" />
            <path d="M555 310 H345" stroke="url(#radialServiceLeft)" strokeWidth="1.5" />
            <path d="M555 355 L430 520 H345" stroke="url(#radialServiceLeft)" strokeWidth="1.5" />

            <path d="M695 265 L820 100 H905" stroke="url(#radialServiceRight)" strokeWidth="1.5" />
            <path d="M695 310 H905" stroke="url(#radialServiceRight)" strokeWidth="1.5" />
            <path d="M695 355 L820 520 H905" stroke="url(#radialServiceRight)" strokeWidth="1.5" />

            <circle cx="345" cy="100" r="4" fill="#E800FF" />
            <circle cx="345" cy="310" r="4" fill="#D946EF" />
            <circle cx="345" cy="520" r="4" fill="#438BFF" />

            <circle cx="905" cy="100" r="4" fill="#438BFF" />
            <circle cx="905" cy="310" r="4" fill="#9BB8FF" />
            <circle cx="905" cy="520" r="4" fill="#E800FF" />

            <circle cx="555" cy="265" r="3" fill="#E800FF" />
            <circle cx="555" cy="310" r="3" fill="#438BFF" />
            <circle cx="555" cy="355" r="3" fill="#438BFF" />

            <circle cx="695" cy="265" r="3" fill="#438BFF" />
            <circle cx="695" cy="310" r="3" fill="#438BFF" />
            <circle cx="695" cy="355" r="3" fill="#E800FF" />
          </svg>

          <div className="relative z-10 flex flex-col gap-7 lg:grid lg:min-h-[590px] lg:grid-cols-[minmax(0,1fr)_190px_minmax(0,1fr)] lg:items-center lg:gap-x-10 lg:gap-y-5 xl:min-h-[620px] xl:grid-cols-[minmax(0,1fr)_220px_minmax(0,1fr)] xl:gap-x-14">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-start-1 lg:row-span-3 lg:grid-cols-1 lg:grid-rows-3 lg:gap-y-5">
              {SERVICES.slice(0, 3).map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  focusedId={focusedId}
                  setFocusedId={setFocusedId}
                  index={index}
                />
              ))}
            </ul>

            <div
              data-aos="zoom-in"
              data-aos-delay="200"
              data-aos-duration="750"
              className="order-first flex justify-center py-5 lg:order-none lg:col-start-2 lg:row-start-2 lg:py-0"
            >
              <div className="flex aspect-square w-[125px] rotate-45 items-center justify-center border border-[#438BFF]/80 bg-[#0B0D14] shadow-[0_0_35px_rgba(67,139,255,0.16),inset_0_0_25px_rgba(67,139,255,0.06)] sm:w-[145px] xl:w-[145px]">
                <div className="-rotate-45 text-center">
                  <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#9BB8FF]">
                    Front-End
                  </span>

                  <span className="font-display mt-2 block text-sm font-bold uppercase tracking-[0.12em] text-white xl:text-base">
                    Solutions
                  </span>

                  <span className="mx-auto mt-3 block h-[2px] w-9 bg-gradient-to-r from-[#E800FF] to-[#438BFF]" />
                </div>
              </div>
            </div>

            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-start-3 lg:row-span-3 lg:grid-cols-1 lg:grid-rows-3 lg:gap-y-5">
              {SERVICES.slice(3).map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  focusedId={focusedId}
                  setFocusedId={setFocusedId}
                  index={index + 3}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;