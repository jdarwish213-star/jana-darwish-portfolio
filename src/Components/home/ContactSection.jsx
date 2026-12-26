import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaEnvelope, FaGithub, FaGlobe, FaTelegramPlane } from "react-icons/fa";

const CONTACT_CHANNELS = [
  {
    label: "Direct Email",
    value: "jdarwish213@gmail.com",
    href: "mailto:jdarwish213@gmail.com?subject=Project%20Inquiry",
    Icon: FaEnvelope,
    external: false,
  },
  {
    label: "Telegram Inquiry",
    value: "Send message via form below",
    href: "#contact-form",
    Icon: FaTelegramPlane,
    external: false,
  },
  {
    label: "GitHub Profile",
    value: "github.com/jdarwish213-star",
    href: "https://github.com/jdarwish213-star",
    Icon: FaGithub,
    external: true,
  },
];

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  message: "",
};

const CARD_BORDER = {
  borderTop: "1.5px solid rgba(232, 0, 255, 0.65)",
  borderBottom: "1.5px solid rgba(67, 139, 255, 0.65)",
  borderLeft: "4px solid #E800FF",
  borderRight: "1px solid rgba(255, 255, 255, 0.1)",
};

const FORM_FIELDSET_BORDER = {
  borderTop: "1.5px solid rgba(232, 0, 255, 0.65)",
  borderBottom: "1.5px solid rgba(67, 139, 255, 0.65)",
  borderLeft: "4px solid #E800FF",
  borderRight: "1px solid rgba(255, 255, 255, 0.1)",
};

const PRIMARY_BTN_BORDER = {
  borderTop: "1.5px solid #E800FF",
  borderBottom: "1.5px solid #438BFF",
  borderLeft: "4px solid #E800FF",
  borderRight: "1px solid rgba(67, 139, 255, 0.45)",
};

const FIELD_STYLES = `
@keyframes legend-plum-flicker {
  0%, 100% {
    opacity: 1;
    color: #E800FF;
    text-shadow: 0 0 8px rgba(232, 0, 255, 0.55);
  }
  50% {
    opacity: 0.42;
    color: #D946EF;
    text-shadow: 0 0 2px rgba(217, 70, 239, 0.18);
  }
}
.legend-plum-blink {
  animation: legend-plum-flicker 1.9s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .legend-plum-blink {
    animation: none;
    opacity: 1;
    color: #D946EF;
  }
}
.contact-field {
  background-color: #050508;
  transition: border-color 200ms ease, box-shadow 220ms ease;
}
.contact-field:focus {
  border-color: #D946EF;
  box-shadow:
    0 0 0 2px rgba(217, 70, 239, 0.28),
    0 0 18px rgba(217, 70, 239, 0.32),
    inset 0 0 14px rgba(217, 70, 239, 0.12);
}
.contact-field:-webkit-autofill,
.contact-field:-webkit-autofill:hover,
.contact-field:-webkit-autofill:focus,
.contact-field:-webkit-autofill:active {
  -webkit-box-shadow:
    0 0 0 1000px #050508 inset,
    0 0 0 2px rgba(217, 70, 239, 0.28),
    0 0 18px rgba(217, 70, 239, 0.32) !important;
  box-shadow:
    0 0 0 1000px #050508 inset,
    0 0 0 2px rgba(217, 70, 239, 0.28),
    0 0 18px rgba(217, 70, 239, 0.32) !important;
  -webkit-text-fill-color: #ffffff !important;
  caret-color: #ffffff;
  transition: background-color 5000s ease-in-out 0s;
}
`;

const validateForm = (values) => {
  const errors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();
  const digitsOnlyPhone = values.phone.replace(/[^\d]/g, "");
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.fullName = "Please enter your full name.";
  } else if (trimmedName.length < 2) {
    errors.fullName = "Name must be at least 2 characters long.";
  }

  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address (e.g., name@domain.com).";
  }

  if (values.phone.trim()) {
    if (digitsOnlyPhone.length < 7 || digitsOnlyPhone.length > 15) {
      errors.phone = "Please enter a valid phone number with 7 to 15 digits.";
    }
  }

  if (!trimmedMessage) {
    errors.message = "Please write a brief message about your project or inquiry.";
  } else if (trimmedMessage.length < 15) {
    errors.message = "Please provide a bit more detail (at least 15 characters).";
  }

  return errors;
};

const ContactSection = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const submitBtnRef = useRef(null);
  const editModalBtnRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isConfirmOpen) {
      wasOpenRef.current = true;
      editModalBtnRef.current?.focus();

      const handleKeyDown = (e) => {
        if (e.key === "Escape" && !isSending) {
          setSendError("");
          setIsConfirmOpen(false);
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      submitBtnRef.current?.focus();
    }
  }, [isConfirmOpen, isSending]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    if (submittedSummary) {
      setSubmittedSummary(null);
    }

    if (touched[name]) {
      const nextErrors = validateForm(updated);
      setErrors((prev) => ({
        ...prev,
        [name]: nextErrors[name],
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateForm(formData);
    setErrors((prev) => ({
      ...prev,
      [name]: nextErrors[name],
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      message: true,
    });

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSendError("");
    setIsConfirmOpen(true);
  };

  const handleConfirmSend = async () => {
    if (isSending) return;

    const payload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
    };

    setIsSending(true);
    setSendError("");

    try {
      const res = await fetch("/api/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || data.ok === false) {
        throw new Error(data.error || "Unable to send message to Telegram.");
      }

      setSubmittedSummary({
        ...payload,
        phone: payload.phone || "Not provided",
      });
      setIsConfirmOpen(false);
      setFormData(INITIAL_FORM);
      setTouched({});
      setErrors({});
    } catch (err) {
      setSendError(err.message || "An error occurred while sending. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const inputBaseClass =
    "contact-field w-full px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none";

  const confirmModal =
    isConfirmOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-modal-title"
            style={{ zIndex: 2147483647 }}
            className="fixed top-0 left-0 right-0 bottom-0 flex h-[100dvh] w-screen items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-xs"
          >
            <div
              style={CARD_BORDER}
              className="my-auto w-full max-w-lg bg-[#0B0D14] p-6 text-white shadow-[0_24px_70px_rgba(139,92,246,0.28)] sm:p-7"
            >
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#9BB8FF]">
                Confirmation Required
              </p>
              <h3
                id="confirm-modal-title"
                className="font-display mt-1 text-xl font-bold uppercase tracking-[0.1em] text-white"
              >
                Confirm Sending Message?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/70">
                Please verify your details before sending:
              </p>

              <dl className="mt-4 space-y-2.5 border-y border-white/10 py-4 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-white/55">Name</dt>
                  <dd className="text-right font-medium text-white">{formData.fullName.trim()}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.14em] text-white/55">Email</dt>
                  <dd className="text-right font-medium text-white">{formData.email.trim()}</dd>
                </div>
                {formData.phone.trim() && (
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.14em] text-white/55">Phone</dt>
                    <dd className="text-right font-medium text-white">{formData.phone.trim()}</dd>
                  </div>
                )}
                <div className="pt-1">
                  <dt className="mb-1 uppercase tracking-[0.14em] text-white/55">Message</dt>
                  <dd className="max-h-28 overflow-y-auto bg-[#050508]/80 p-2.5 text-white/85">
                    {formData.message.trim()}
                  </dd>
                </div>
              </dl>

              {sendError && (
                <p role="alert" className="mt-3 text-xs text-[#F5A6FF]">
                  {sendError}
                </p>
              )}

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  ref={editModalBtnRef}
                  type="button"
                  disabled={isSending}
                  onClick={() => {
                    setSendError("");
                    setIsConfirmOpen(false);
                  }}
                  className="cursor-pointer border border-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 transition-colors duration-200 hover:border-[#438BFF]/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Edit Message
                </button>
                <button
                  type="button"
                  disabled={isSending}
                  onClick={handleConfirmSend}
                  style={PRIMARY_BTN_BORDER}
                  className="cursor-pointer bg-[#050508] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-[#121626] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSending ? "Sending..." : "Confirm & Send"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate w-full overflow-hidden bg-[#050508] py-14 text-white sm:py-20"
    >
      <style>{FIELD_STYLES}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, #050508 0%, rgba(5, 5, 8, 0.72) 18%, rgba(5, 5, 8, 0.92) 100%), radial-gradient(rgba(255, 255, 255, 0.055) 1px, transparent 1px), radial-gradient(ellipse 62% 46% at 22% 24%, rgba(232, 0, 255, 0.11) 0%, transparent 74%), radial-gradient(ellipse 62% 46% at 80% 78%, rgba(67, 139, 255, 0.13) 0%, transparent 74%)",
          backgroundSize: "100% 100%, 24px 24px, 100% 100%, 100% 100%",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-8">
        <header data-aos="fade-up" className="mb-8 sm:mb-10">
          <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#9BB8FF]">
            Get in Touch
          </p>
          <h2
            id="contact-heading"
            className="font-display mt-1 text-2xl font-bold uppercase tracking-[0.14em] text-white sm:text-3xl lg:text-4xl"
          >
            Start a Conversation
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/70 sm:text-sm">
            Share a few project details below and review your message before sending.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          <aside
            aria-label="Collaboration details and direct links"
            data-aos="fade-up"
            style={CARD_BORDER}
            className="flex h-full flex-col justify-between gap-5 bg-[#0B0D14]/85 p-5 sm:p-6 lg:col-span-5"
          >
            <div className="space-y-4">
              <div>
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#9BB8FF]">
                  Work Together
                </p>
                <h3 className="font-display mt-0.5 text-base font-bold uppercase tracking-[0.1em] text-white sm:text-lg">
                  Project Inquiries &amp; Links
                </h3>
              </div>

              <ul className="space-y-3">
                {CONTACT_CHANNELS.map(({ label, value, href, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-3 border-b border-white/10 pb-3 transition-colors duration-200"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/10 bg-[#050508] text-[#D946EF] transition-colors duration-200 group-hover:border-[#438BFF]/60 group-hover:text-white">
                        <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                          {label}
                        </span>
                        <span className="mt-0.5 block truncate text-xs font-medium text-white/90 transition-colors duration-200 group-hover:text-[#9BB8FF] sm:text-sm">
                          {value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4 text-xs">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 uppercase tracking-[0.16em] text-white/65">
                  <FaGlobe aria-hidden="true" className="h-3.5 w-3.5 text-[#D946EF]" />
                  <span>Work Mode</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.16em] text-[#9BB8FF]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 bg-[#D946EF] shadow-[0_0_8px_#D946EF]"
                  />
                  <span>Remote &amp; Freelance</span>
                </span>
              </div>
              <p className="leading-relaxed text-white/65">
                Clean component architecture, responsive layouts, and clear milestones from brief to
                handoff.
              </p>
            </div>
          </aside>

          <div
            id="contact-form"
            data-aos="fade-up"
            data-aos-delay="100"
            className="flex h-full flex-col lg:-mt-3 lg:col-span-7"
          >
            <form onSubmit={handleFormSubmit} noValidate className="flex h-full flex-col">
              <fieldset
                style={FORM_FIELDSET_BORDER}
                className="flex h-full min-w-0 flex-col justify-between bg-[#0B0D14]/90 px-5 pb-5 pt-2 sm:px-6 sm:pb-6"
              >
                <legend className="font-display legend-plum-blink px-3 text-xl font-bold uppercase tracking-[0.14em] sm:text-2xl">
                  Send Message
                </legend>

                <div className="flex flex-1 flex-col justify-between space-y-3.5">
                  {submittedSummary && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="border border-[#438BFF]/50 bg-[#101528]/90 p-3.5 text-xs text-white"
                    >
                      <p className="font-display font-bold uppercase tracking-[0.18em] text-[#9BB8FF]">
                        Message Sent Successfully
                      </p>
                      <p className="mt-1 leading-relaxed text-white/80">
                        Thank you,{" "}
                        <span className="font-semibold text-white">{submittedSummary.fullName}</span>.
                        Your message has been sent directly to Telegram.
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85"
                      >
                        Full Name <span aria-hidden="true" className="text-[#D946EF]">*</span>
                      </label>
                      <input
                        id="contact-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={formData.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? "error-full-name" : undefined}
                        className={`${inputBaseClass} border ${
                          errors.fullName ? "border-[#E800FF]" : "border-white/15"
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="error-full-name"
                          role="alert"
                          className="mt-1 text-[11px] text-[#F5A6FF]"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85"
                      >
                        Email Address <span aria-hidden="true" className="text-[#D946EF]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "error-email" : undefined}
                        className={`${inputBaseClass} border ${
                          errors.email ? "border-[#E800FF]" : "border-white/15"
                        }`}
                      />
                      {errors.email && (
                        <p id="error-email" role="alert" className="mt-1 text-[11px] text-[#F5A6FF]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85"
                    >
                      Phone / WhatsApp{" "}
                      <span className="text-[10px] font-normal text-white/45">(Optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+1 234 567 8900"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "error-phone" : undefined}
                      className={`${inputBaseClass} border ${
                        errors.phone ? "border-[#E800FF]" : "border-white/15"
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" role="alert" className="mt-1 text-[11px] text-[#F5A6FF]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85"
                    >
                      Project Details <span aria-hidden="true" className="text-[#D946EF]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      placeholder="Share your goals, timeline, and what you need built..."
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "error-message" : undefined}
                      className={`${inputBaseClass} resize-y border ${
                        errors.message ? "border-[#E800FF]" : "border-white/15"
                      }`}
                    />
                    {errors.message && (
                      <p id="error-message" role="alert" className="mt-1 text-[11px] text-[#F5A6FF]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                    <p className="text-[11px] text-white/55">
                      A confirmation prompt appears before sending.
                    </p>

                    <button
                      ref={submitBtnRef}
                      type="submit"
                      style={PRIMARY_BTN_BORDER}
                      className="cursor-pointer bg-[#050508] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#121626]"
                    >
                      Review &amp; Send
                    </button>
                  </div>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
      </div>

      {confirmModal}
    </section>
  );
};

export default ContactSection;