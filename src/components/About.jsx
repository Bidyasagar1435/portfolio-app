import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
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
    glow: "border-[#06B6D4]/30",
    badge: "text-[#06B6D4] bg-[#06B6D4]/10",
  },
  {
    name: "Node & Express",
    subtitle: "Scalable REST APIs",
    icon: Server,
    position: "top-12 -right-2 sm:-right-6",
    glow: "border-[#2563EB]/35",
    badge: "text-[#2563EB] bg-[#2563EB]/15",
  },
  {
    name: "MongoDB",
    subtitle: "Flexible Data Models",
    icon: Database,
    position: "-bottom-5 right-4 sm:right-10",
    glow: "border-[#8B5CF6]/35",
    badge: "text-[#8B5CF6] bg-[#8B5CF6]/15",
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
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#090B10] py-24 text-[#C0C7D1] md:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#2563EB] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
              ABOUT ME
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              A Little{" "}
              <span className="text-[#2563EB]">About Me</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-[#C0C7D1] sm:text-lg">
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
            </p>

            <p className="mt-4 text-base leading-8 text-gray-400">
              I build end-to-end products with{" "}
              <span className="text-[#C0C7D1]">React</span>,{" "}
              <span className="text-[#C0C7D1]">Next.js</span>,{" "}
              <span className="text-[#C0C7D1]">Node.js</span>,{" "}
              <span className="text-[#C0C7D1]">Express.js</span>, and{" "}
              <span className="text-[#C0C7D1]">MongoDB</span>—connecting
              interactive frontends with structured, performant backend systems.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-400">
              Driven by curiosity and a love for solving real-world problems, I
              continuously explore emerging tools and architectural patterns to
              write cleaner, faster, and more maintainable software.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md sm:grid-cols-3">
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
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <motion.a
                href="#contact"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white transition-all dura sm:text-base"
              >
                Let&apos;s Talk
                <ArrowUpRight size={18} />
              </motion.a>

              <motion.a
                href="/resume.pdf"
                download
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/40 bg-[#2563EB]/15 px-7 py-3.5 text-sm font-semibold text-white  transition-all duration-500 hover:bg-[#2563EB] sm:text-base"
              >
                Download Resume
                <Download size={18} />
              </motion.a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg py-6">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-6 z-0 h-3 w-3 rounded-full bg-[#06B6D4] shadow-[0_0_16px_#06B6D4]"
            />

            <div className="relative z-10 overflow-hidden rounded-3xl border border-white/10 bg-[#0E131D]/85 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-6">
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
                    [&quot;React&quot;, &quot;Express.js&quot;, &quot;Node.js&quot;, &quot;MongoDB&quot;]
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

            {FLOATING_TECH.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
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
                </div>
              );
            })}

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
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-colors duration-300 ${card.borderHover}`}
              >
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
        </div>
      </div>
    </section>
  );
};

export default About;
