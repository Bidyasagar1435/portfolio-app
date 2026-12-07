import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { contactData } from "@/Data/data";

function GithubIcon({ size = 18, className = "", ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 18, className = "", ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const SOCIAL_ICON_MAP = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
};

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = "Please enter a subject.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || "Portfolio Inquiry"
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${contactData.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    window.location.href = buildMailtoHref();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#090B10] pt-24 pb-12 text-[#C0C7D1] md:pt-28"
    >
      {/* Subtle ambient background glows */}
      <div className="pointer-events-none absolute top-12 left-1/4 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-[130px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-20 h-80 w-80 rounded-full bg-[#06B6D4]/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
            GET IN TOUCH
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s <span className="text-[#2563EB]">Connect</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-400 sm:text-lg">
            Have a project in mind, an opportunity to discuss, or just want to
            say hello? Reach out and I&apos;ll get back to you soon.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10"
        >
          {/* LEFT COLUMN - Contact Info & Socials */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-between gap-6 lg:col-span-2"
          >
            <div className="rounded-2xl bg-gradient-to-br from-[#2563EB]/60 via-[#06B6D4]/35 to-[#8B5CF6]/20 p-[1px] shadow-[0_0_24px_rgba(37,99,235,0.14)]">
              <div className="relative overflow-hidden rounded-[15px] bg-[#0C1018]/95 p-6 backdrop-blur-xl sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB] to-transparent"
                />

                <div className="inline-flex items-center gap-2 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 px-3 py-1 text-xs font-medium text-[#22D3EE]">
                  <Sparkles size={12} />
                  <span>{contactData.availability}</span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                  Contact Information
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Prefer direct email or exploring my repositories? Use any of
                  the channels below.
                </p>

                <div className="mt-6 space-y-4">
                  {/* Email card with copy action */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#090B10]/85 p-3.5 transition-colors hover:border-[#2563EB]/40">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2563EB]/30 bg-[#2563EB]/15 text-[#60A5FA]">
                        <Mail size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-gray-400">
                          Email
                        </p>
                        <a
                          href={`mailto:${contactData.email}`}
                          className="block truncate text-sm font-semibold text-white transition-colors hover:text-[#60A5FA]"
                        >
                          {contactData.email}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-gray-300 transition-colors hover:border-[#06B6D4]/40 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check size={13} className="text-[#22D3EE]" />
                          <span className="text-[#22D3EE]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Location card */}
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#090B10]/85 p-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#06B6D4]/30 bg-[#06B6D4]/15 text-[#22D3EE]">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-400">
                        Location
                      </p>
                      <p className="text-sm font-semibold text-white">
                        {contactData.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    Social Profiles
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {contactData.socials.map((social) => {
                      const IconComponent =
                        SOCIAL_ICON_MAP[social.name] ?? ArrowUpRight;
                      return (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#090B10]/85 px-4 py-3 transition-all hover:border-[#2563EB]/45 hover:bg-[#2563EB]/10"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <IconComponent
                              size={17}
                              className="shrink-0 text-[#60A5FA]"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-white">
                                {social.name}
                              </p>
                              <p className="truncate text-[11px] text-gray-400">
                                {social.handle}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight
                            size={15}
                            className="shrink-0 text-gray-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                          />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN - Contact Form */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            <div className="h-full rounded-2xl bg-gradient-to-br from-[#06B6D4]/60 via-[#2563EB]/45 to-[#8B5CF6]/25 p-[1px] shadow-[0_0_24px_rgba(6,182,212,0.14)]">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#0C1018]/95 p-6 backdrop-blur-xl sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent"
                />

                <div>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Send a Message
                  </h3>
                  <p className="mt-1.5 text-sm text-gray-400">
                    Fill out the form below to start a conversation directly via
                    your email client.
                  </p>
                </div>

                {submitted ? (
                  <div className="my-auto flex flex-col items-center justify-center py-10 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#06B6D4]/35 bg-[#06B6D4]/15 text-[#22D3EE]">
                      <CheckCircle2 size={28} />
                    </div>
                    <h4 className="mt-4 text-xl font-bold text-white">
                      Message Ready!
                    </h4>
                    <p className="mt-2 max-w-md text-sm leading-6 text-gray-400">
                      Your email client should open with your message prefilled.
                      If it didn&apos;t open automatically, use the button below.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all hover:bg-[#1D4ED8]"
                      >
                        <Mail size={16} />
                        Open Email Client
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData(INITIAL_FORM);
                        }}
                        className="cursor-pointer rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-[#C0C7D1] transition-colors hover:border-[#2563EB]/45 hover:text-white"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-xs font-semibold tracking-wide text-[#C0C7D1] uppercase"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Name..."
                          aria-invalid={Boolean(errors.name)}
                          className="w-full rounded-xl border border-white/10 bg-[#090B10]/90 px-4 py-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-[#2563EB] focus:outline-none"
                        />
                        {errors.name && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs text-rose-400"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-xs font-semibold tracking-wide text-[#C0C7D1] uppercase"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Email..."
                          aria-invalid={Boolean(errors.email)}
                          className="w-full rounded-xl border border-white/10 bg-[#090B10]/90 px-4 py-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-[#2563EB] focus:outline-none"
                        />
                        {errors.email && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs text-rose-400"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-2 block text-xs font-semibold tracking-wide text-[#C0C7D1] uppercase"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project collaboration or job opportunity"
                        aria-invalid={Boolean(errors.subject)}
                        className="w-full rounded-xl border border-white/10 bg-[#090B10]/90 px-4 py-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-[#2563EB] focus:outline-none"
                      />
                      {errors.subject && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-400">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-xs font-semibold tracking-wide text-[#C0C7D1] uppercase"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me a bit about your project, timeline, or how we can work together..."
                        aria-invalid={Boolean(errors.message)}
                        className="w-full resize-none rounded-xl border border-white/10 bg-[#090B10]/90 px-4 py-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-[#2563EB] focus:outline-none"
                      />
                      {errors.message && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <motion.button
                        type="submit"
                        whileHover={
                          shouldReduceMotion ? undefined : { scale: 1.02, y: -1 }
                        }
                        whileTap={
                          shouldReduceMotion ? undefined : { scale: 0.98 }
                        }
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.4)] transition-all hover:bg-[#1D4ED8] hover:shadow-[0_0_32px_rgba(37,99,235,0.6)] sm:w-auto"
                      >
                        Send Message
                        <Send size={16} />
                      </motion.button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Footer Strip */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-gray-500 sm:flex-row sm:text-sm">
          <p>
            &copy; {new Date().getFullYear()} Bidyasagar Sahu. Built with React
            &amp; Tailwind CSS.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-gray-400 transition-colors hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </a>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
