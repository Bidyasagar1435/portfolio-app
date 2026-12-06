import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Atom,
  Cloud,
  Code,
  Code2,
  Component,
  Container,
  Database,
  FileCode,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Network,
  Package,
  Palette,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Triangle,
  Wind,
  Workflow,
} from "lucide-react";
import { skillsData } from "@/Data/data";

function GithubIcon({ size = 16, className = "", ...props }) {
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

const ICON_MAP = {
  Atom,
  Cloud,
  Code,
  Code2,
  Component,
  Container,
  Database,
  FileCode,
  FileCode2,
  GitBranch,
  Github: GithubIcon,
  Globe,
  Layers,
  Lock,
  Network,
  Package,
  Palette,
  Send,
  Server,
  ShieldCheck,
  Triangle,
  Wind,
  Workflow,
};

const CATEGORY_THEMES = {
  1: {
    badge: "border-[#2563EB]/35 bg-[#2563EB]/10 text-[#2563EB]",
    borderGradient: "from-[#2563EB]/70 via-[#06B6D4]/40 to-[#2563EB]/20",
    borderGlow: "shadow-[0_0_10px_rgba(37,99,235,0.2)]",
    topLine: "from-transparent via-[#2563EB] to-transparent",
    iconColor: "text-[#2563EB]",
    pillHover: "hover:border-[#2563EB]/50 hover:bg-[#2563EB]/10",
  },
  2: {
    badge: "border-[#06B6D4]/35 bg-[#06B6D4]/10 text-[#06B6D4]",
    borderGradient: "from-[#06B6D4]/70 via-[#2563EB]/40 to-[#06B6D4]/20",
    borderGlow: "shadow-[0_0_10px_rgba(6,182,212,0.18)]",
    topLine: "from-transparent via-[#06B6D4] to-transparent",
    iconColor: "text-[#06B6D4]",
    pillHover: "hover:border-[#06B6D4]/50 hover:bg-[#06B6D4]/10",
  },
  3: {
    badge: "border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-[#8B5CF6]",
    borderGradient: "from-[#8B5CF6]/70 via-[#2563EB]/40 to-[#8B5CF6]/20",
    borderGlow: "shadow-[0_0_10px_rgba(139,92,246,0.18)]",
    topLine: "from-transparent via-[#8B5CF6] to-transparent",
    iconColor: "text-[#8B5CF6]",
    pillHover: "hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10",
  },
  4: {
    badge: "border-[#2563EB]/35 bg-[#2563EB]/10 text-[#06B6D4]",
    borderGradient: "from-[#2563EB]/65 via-[#8B5CF6]/40 to-[#06B6D4]/25",
    borderGlow: "shadow-[0_0_10px_rgba(37,99,235,0.18)]",
    topLine: "from-transparent via-[#2563EB] to-transparent",
    iconColor: "text-[#2563EB]",
    pillHover: "hover:border-[#2563EB]/50 hover:bg-[#2563EB]/10",
  },
  5: {
    badge: "border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-[#06B6D4]",
    borderGradient: "from-[#06B6D4]/65 via-[#8B5CF6]/45 to-[#2563EB]/25",
    borderGlow: "shadow-[0_0_10px_rgba(6,182,212,0.18)]",
    topLine: "from-transparent via-[#06B6D4] to-transparent",
    iconColor: "text-[#06B6D4]",
    pillHover: "hover:border-[#06B6D4]/50 hover:bg-[#06B6D4]/10",
  },
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const shouldReduceMotion = useReducedMotion();

  const filteredCategories =
    activeCategory === "all"
      ? skillsData
      : skillsData.filter((item) => item.id === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#090B10] py-24 text-[#C0C7D1] md:py-28"
    >
      {/* Subtle ambient background glows */}
      <div className="pointer-events-none absolute top-12 right-1/4 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-10 left-1/4 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-[130px]" />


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
            SKILLS &amp; STACK
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Technical <span className="text-[#2563EB]">Skills</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-400 sm:text-lg">
            Technologies, frameworks, and tools I use to design, build, and
            scale modern full-stack web applications.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
              activeCategory === "all"
                ? "border-[#2563EB] bg-[#2563EB] text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                : "border-white/10 bg-white/[0.03] text-[#C0C7D1] hover:border-[#2563EB]/40 hover:text-white"
            }`}
          >
            All Skills
          </button>

          {skillsData.map((group) => {
            const isActive = activeCategory === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(group.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                  isActive
                    ? "border-[#2563EB] bg-[#2563EB] text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                    : "border-white/10 bg-white/[0.03] text-[#C0C7D1] hover:border-[#2563EB]/40 hover:text-white"
                }`}
              >
                {group.category}
              </button>
            );
          })}
        </div>

        {/* Skills Bento Grid */}
        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredCategories.map((group) => {
            const theme = CATEGORY_THEMES[group.id] ?? CATEGORY_THEMES[1];
            const isExpanded =
              activeCategory !== "all"
                ? "md:col-span-2 lg:col-span-3"
                : group.id === 1
                  ? "md:col-span-2 lg:col-span-2"
                  : "";
            const isExploring = group.id === 5;

            return (
              <motion.div
                key={group.id}
                variants={cardVariants}
                className={`relative rounded-2xl bg-gradient-to-br p-[1px] ${theme.borderGradient} ${theme.borderGlow} ${isExpanded}`}
              >
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#0C1018]/95 p-6 backdrop-blur-xl sm:p-7">
                  {/* Top glowing border hairline */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${theme.topLine}`}
                  />

                  <div className="relative z-10">
                    {/* Card Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white sm:text-xl">
                          {group.category}
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-gray-400">
                          {group.description}
                        </p>
                      </div>

                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${theme.badge}`}
                      >
                        {isExploring && (
                          <Sparkles size={12} className="shrink-0" />
                        )}
                        {group.skills.length} skills
                      </span>
                    </div>

                    {/* Skill Chips */}
                    <div
                      className={`mt-6 ${
                        group.id === 1 || activeCategory !== "all"
                          ? "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
                          : "flex flex-wrap gap-2.5"
                      }`}
                    >
                      {group.skills.map((skill) => {
                        const IconComponent = ICON_MAP[skill.icon] ?? Code2;
                        return (
                          <div
                            key={skill.name}
                            className={`flex min-w-0 items-center gap-2.5 rounded-xl border border-white/10 bg-[#090B10]/85 px-3.5 py-2.5 text-sm font-medium text-[#C0C7D1] transition-all duration-200 hover:text-white ${theme.pillHover}`}
                          >
                            <IconComponent
                              size={16}
                              className={`shrink-0 ${theme.iconColor}`}
                            />
                            <span className="truncate">{skill.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
