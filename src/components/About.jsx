import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Braces,
  Code2,
  Cpu,
  Database,
  Download,
  Globe,
  Lightbulb,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";

const HIGHLIGHT_CARDS = [
  {
    title: "Problem Solver",
    description:
      "Breaking down complex product challenges into clean architecture, reliable APIs, and intuitive user flows.",
    icon: Lightbulb,
    accent: "from-[#2563EB]/20 via-[#06B6D4]/10 to-transparent",
    iconColor: "text-[#06B6D4] border-[#06B6D4]/30 bg-[#06B6D4]/10",
    borderHover: "hover:border-[#06B6D4]/40",
  },
  {
    title: "Continuous Learner",
    description:
      "Exploring modern frameworks, backend patterns, and performance best practices to keep every build sharper.",
    icon: BookOpen,
    accent: "from-[#2563EB]/25 via-[#2563EB]/10 to-transparent",
    iconColor: "text-[#2563EB] border-[#2563EB]/30 bg-[#2563EB]/10",
    borderHover: "hover:border-[#2563EB]/50",
  },
  {
    title: "Creative Developer",
    description:
      "Blending thoughtful UI craft, fluid motion, and solid engineering to create memorable digital experiences.",
    icon: Sparkles,
    accent: "from-[#8B5CF6]/20 via-[#2563EB]/10 to-transparent",
    iconColor: "text-[#8B5CF6] border-[#8B5CF6]/30 bg-[#8B5CF6]/10",
    borderHover: "hover:border-[#8B5CF6]/40",
  },
];

const DEFAULT_STATS = [
  { label: "Projects Built", value: null, fallback: "Full-Stack Web Apps" },
  { label: "Technologies", value: null, fallback: "MERN & Next.js" },
  { label: "Learning Journey", value: null, fallback: "Always Evolving" },
];

const FLOATING_TECH = [
  {
    name: "React & Next.js",
    subtitle: "Modern UI & SSR",
    icon: Code2,
    position: "-top-4 -left-2 sm:-left-6",
    glow: "border-[#06B6D4]/30 shadow-[0_0_25px_rgba(6,182,212,0.18)]",
    badge: "text-[#06B6D4] bg-[#06B6D4]/10",
    floatOffset: [-6, 6],
    duration: 4.5,
  },
  {
    name: "Node & Express",
    subtitle: "Scalable REST APIs",
    icon: Server,
    position: "top-12 -right-2 sm:-right-6",
    glow: "border-[#2563EB]/35 shadow-[0_0_25px_rgba(37,99,235,0.22)]",
    badge: "text-[#2563EB] bg-[#2563EB]/15",
    floatOffset: [6, -6],
    duration: 5.2,
  },
  {
    name: "MongoDB",
    subtitle: "Flexible Data Models",
    icon: Database,
    position: "-bottom-5 right-4 sm:right-10",
    glow: "border-[#8B5CF6]/35 shadow-[0_0_25px_rgba(139,92,246,0.2)]",
    badge: "text-[#8B5CF6] bg-[#8B5CF6]/15",
    floatOffset: [-5, 5],
    duration: 4.8,
  },
];

function AnimatedCounter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || shouldReduceMotion) return;

    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [inView, value, shouldReduceMotion]);

  return (
    <span ref={ref}>
      {shouldReduceMotion ? value : display}
      {suffix}
    </span>
  );
}

const About = ({ stats = DEFAULT_STATS }) => {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [28, -28]
  );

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
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#090B10] py-24 text-[#C0C7D1] md:py-28"
    >
      {/* Ambient multi-color background glows */}
      <div className="pointer-events-none absolute -top-20 left-1/4 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/3 right-0 h-80 w-80 rounded-full bg-[#06B6D4]/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        {/* Two-column intro & visual layout */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* LEFT SIDE - About Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="z-10"
          >
            {/* Section label */}
            <motion.div
              variants={itemVariants}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#2563EB] uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
              ABOUT ME
            </motion.div>

            {/* Main heading */}
            <motion.h2
              variants={itemVariants}
              className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              A Little{" "}
              <span className="text-[#2563EB]">About Me</span>
            </motion.h2>

            {/* Introduction paragraphs */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-base leading-8 text-[#C0C7D1] sm:text-lg"
            >
              I&apos;m a passionate{" "}
              <span className="font-semibold text-white">
                Full-Stack Developer
              </span>{" "}
              focused on crafting{" "}
              <span className="text-[#2563EB]">
                modern, responsive, and scalable
              </span>{" "}
              web applications that deliver both clean engineering and refined
              user experiences.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-4 text-base leading-8 text-gray-400"
            >
              I build end-to-end products with{" "}
              <span className="text-[#C0C7D1]">React</span>,{" "}
              <span className="text-[#C0C7D1]">Next.js</span>,{" "}
              <span className="text-[#C0C7D1]">Node.js</span>,{" "}
              <span className="text-[#C0C7D1]">Express.js</span>, and{" "}
              <span className="text-[#C0C7D1]">MongoDB</span>—connecting
              interactive frontends with structured, performant backend systems.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-4 text-base leading-8 text-gray-400"
            >
              Driven by curiosity and a love for solving real-world problems, I
              continuously explore emerging tools and architectural patterns to
              write cleaner, faster, and more maintainable software.
            </motion.p>

            {/* Compact Statistics Row */}
            <motion.div
              variants={itemVariants}
              className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md sm:grid-cols-3"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col border-white/10 sm:border-r sm:pr-4 sm:last:border-r-0 sm:last:pr-0"
                >
                  <span className="text-lg font-bold text-white sm:text-xl">
                    {typeof stat.value === "number" ? (
                      <AnimatedCounter
                        value={stat.value}
                        suffix={stat.suffix ?? ""}
                      />
                    ) : (
                      <span className="bg-gradient-to-r from-white via-[#C0C7D1] to-[#06B6D4] bg-clip-text text-transparent">
                        {stat.fallback}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 text-xs font-medium tracking-wide text-gray-400 uppercase">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-4"
            >
              <motion.a
                href="#contact"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(37,99,235,0.35)] transition-shadow hover:shadow-[0_0_38px_rgba(37,99,235,0.65)] sm:text-base"
              >
                Let&apos;s Talk
                <ArrowUpRight size={18} />
              </motion.a>

              <motion.a
                href="/resume.pdf"
                download
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/40 bg-[#2563EB]/15 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.18)] transition-all hover:bg-[#2563EB] hover:shadow-[0_0_35px_rgba(37,99,235,0.5)] sm:text-base"
              >
                Download Resume
                <Download size={18} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - Visual Composition */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 40 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{ y: parallaxY }}
            className="relative mx-auto w-full max-w-lg py-6"
          >

            {/* Small glowing decorative elements */}
            <motion.span
              aria-hidden="true"
              animate={
                shouldReduceMotion ? undefined : { y: [-6, 6, -6] }
              }
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute top-4 left-6 z-0 h-3 w-3 rounded-full bg-[#06B6D4] shadow-[0_0_16px_#06B6D4]"
            />
            <motion.span
              aria-hidden="true"
              animate={
                shouldReduceMotion ? undefined : { y: [6, -6, 6] }
              }
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute bottom-10 -left-3 z-0 h-2.5 w-2.5 rounded-full bg-[#8B5CF6] shadow-[0_0_16px_#8B5CF6]"
            />
            <motion.span
              aria-hidden="true"
              animate={
                shouldReduceMotion ? undefined : { scale: [1, 1.3, 1] }
              }
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-2 right-12 z-0 h-2 w-2 rounded-full bg-[#2563EB] shadow-[0_0_14px_#2563EB]"
            />

            {/* Main Developer Illustration / Workspace Glass Card */}
            <div className="relative z-10 overflow-hidden rounded-3xl border border-white/10 bg-[#0E131D]/85 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-6">
              {/* Top gradient hairline */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/80 to-[#06B6D4]/60" />

              {/* Window header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#06B6D4]/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                  <span className="ml-2 font-mono text-xs text-gray-400">
                    developer.profile.jsx
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 px-2.5 py-1 text-[11px] font-medium text-[#06B6D4]">
                  <Terminal size={12} />
                  Full-Stack
                </div>
              </div>

              {/* Stylized Workspace Code & Architecture Preview */}
              <div className="mt-5 rounded-2xl border border-white/5 bg-[#090B10]/90 p-4 font-mono text-xs leading-6 sm:text-sm">
                <div className="flex items-center gap-2 text-gray-500">
                  <Braces size={14} className="text-[#8B5CF6]" />
                  <span>{"// engineering mindset"}</span>
                </div>
                <p className="mt-2 text-[#C0C7D1]">
                  <span className="text-[#8B5CF6]">const</span>{" "}
                  <span className="text-[#06B6D4]">developer</span>{" "}
                  <span className="text-gray-500">=</span> {"{"}
                </p>
                <p className="pl-4 text-gray-400">
                  name:{" "}
                  <span className="text-white">&quot;Bidyasagar Sahu&quot;</span>,
                </p>
                <p className="pl-4 text-gray-400">
                  stack:{" "}
                  <span className="text-[#2563EB]">
                    [&quot;React&quot;, &quot;Next.js&quot;, &quot;Node&quot;, &quot;MongoDB&quot;]
                  </span>
                  ,
                </p>
                <p className="pl-4 text-gray-400">
                  focus:{" "}
                  <span className="text-[#06B6D4]">
                    &quot;Scalable &amp; Responsive Web&quot;
                  </span>
                  ,
                </p>
                <p className="text-[#C0C7D1]">{"};"}</p>
              </div>

              {/* Glassmorphism Developer Information Card */}
              <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md">
                <div className="flex items-start gap-2.5">
                  <div className="rounded-lg border border-[#2563EB]/30 bg-[#2563EB]/15 p-2 text-[#2563EB]">
                    <Globe size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Frontend</p>
                    <p className="text-sm font-semibold text-white">
                      React &amp; Next.js
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/15 p-2 text-[#8B5CF6]">
                    <Cpu size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Backend &amp; DB</p>
                    <p className="text-sm font-semibold text-white">
                      Node · Express · MongoDB
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Technology Cards (desktop/tablet) */}
            {FLOATING_TECH.map((tech) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { y: [tech.floatOffset[0], tech.floatOffset[1], tech.floatOffset[0]] }
                  }
                  transition={{
                    duration: tech.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute z-20 hidden items-center gap-2.5 rounded-2xl border bg-[#0F1420]/90 px-3.5 py-2.5 backdrop-blur-xl sm:flex ${tech.position} ${tech.glow}`}
                >
                  <div className={`rounded-xl p-2 ${tech.badge}`}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {tech.name}
                    </p>
                    <p className="text-[11px] text-gray-400">{tech.subtitle}</p>
                  </div>
                </motion.div>
              );
            })}

            {/* Compact Tech Cards on Mobile */}
            <div className="relative z-10 mt-4 grid grid-cols-1 gap-2.5 sm:hidden">
              {FLOATING_TECH.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.name}
                    className={`flex items-center gap-3 rounded-2xl border bg-[#0F1420]/90 px-3.5 py-2.5 backdrop-blur-xl ${tech.glow}`}
                  >
                    <div className={`rounded-xl p-2 ${tech.badge}`}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {tech.name}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        {tech.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* 3. Additional Information Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {HIGHLIGHT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                variants={itemVariants}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-colors duration-300 ${card.borderHover}`}
              >
                {/* Hover gradient sheen */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative z-10">
                  <div
                    className={`inline-flex rounded-xl border p-3 ${card.iconColor}`}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
