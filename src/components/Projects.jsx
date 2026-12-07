import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { projectsData } from "@/Data/data";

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

const CARD_THEMES = [
  {
    borderGradient: "from-[#2563EB]/70 via-[#06B6D4]/45 to-[#2563EB]/20",
    borderGlow: "shadow-[0_0_24px_rgba(37,99,235,0.16)]",
    topLine: "from-transparent via-[#2563EB] to-transparent",
    badge: "border-[#2563EB]/35 bg-[#2563EB]/15 text-[#60A5FA]",
    accentText: "text-[#2563EB]",
    checkColor: "text-[#06B6D4]",
    previewBg: "from-[#0F1B33] via-[#0B1220] to-[#090B10]",
    previewOrb: "bg-[#2563EB]/25",
  },
  {
    borderGradient: "from-[#06B6D4]/70 via-[#2563EB]/45 to-[#06B6D4]/20",
    borderGlow: "shadow-[0_0_24px_rgba(6,182,212,0.14)]",
    topLine: "from-transparent via-[#06B6D4] to-transparent",
    badge: "border-[#06B6D4]/35 bg-[#06B6D4]/15 text-[#22D3EE]",
    accentText: "text-[#06B6D4]",
    checkColor: "text-[#06B6D4]",
    previewBg: "from-[#0A222D] via-[#0B1420] to-[#090B10]",
    previewOrb: "bg-[#06B6D4]/25",
  },
  {
    borderGradient: "from-[#8B5CF6]/70 via-[#2563EB]/45 to-[#8B5CF6]/20",
    borderGlow: "shadow-[0_0_24px_rgba(139,92,246,0.15)]",
    topLine: "from-transparent via-[#8B5CF6] to-transparent",
    badge: "border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#A78BFA]",
    accentText: "text-[#8B5CF6]",
    checkColor: "text-[#8B5CF6]",
    previewBg: "from-[#1A1333] via-[#0E1122] to-[#090B10]",
    previewOrb: "bg-[#8B5CF6]/25",
  },
];

function ProjectPreview({ project, theme }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!project.image || imageFailed) {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${theme.previewBg} p-5`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full blur-3xl ${theme.previewOrb}`}
        />

        {/* Stylized browser chrome */}
        <div className="relative z-10 flex items-center justify-between rounded-xl border border-white/10 bg-[#090B10]/80 px-3.5 py-2 backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-[#06B6D4]/70" />
            <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
          </div>
          <span className="truncate font-mono text-[11px] text-gray-400">
            {project.title.toLowerCase().replace(/\s+/g, "-")}.app
          </span>
          <Code2 size={13} className="shrink-0 text-gray-500" />
        </div>

        {/* Center project highlight */}
        <div className="relative z-10 my-auto flex flex-col items-start gap-2 pt-4">
          <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white">
            <Layers size={14} className={theme.accentText} />
            <span>{project.title}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-[#090B10]/70 px-2 py-0.5 font-mono text-[11px] text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`${project.title} preview`}
      loading="lazy"
      onError={() => setImageFailed(true)}
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
    />
  );
}

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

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
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#090B10] py-24 text-[#C0C7D1] md:py-28"
    >
      {/* Subtle ambient background glows */}
      <div className="pointer-events-none absolute top-16 left-1/4 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/2 right-1/4 h-80 w-80 rounded-full bg-[#06B6D4]/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-[130px]" />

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
            SELECTED WORK
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Featured <span className="text-[#2563EB]">Projects</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-400 sm:text-lg">
            A collection of full-stack and frontend applications built with
            clean architecture, responsive interfaces, and practical user flows.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2"
        >
          {projectsData.map((project, index) => {
            const theme = CARD_THEMES[index % CARD_THEMES.length];

            return (
              <motion.article
                key={project.id}
                variants={cardVariants}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className={`group relative rounded-2xl bg-gradient-to-br p-[1px] ${theme.borderGradient} ${theme.borderGlow}`}
              >
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#0C1018]/95 backdrop-blur-xl">
                  {/* Top glowing hairline */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r ${theme.topLine}`}
                  />

                  {/* Preview Image / Fallback Mockup */}
                  <div
                    onClick={() => setSelectedProject({ project, theme })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProject({ project, theme });
                      }
                    }}
                    aria-label={`View details for ${project.title}`}
                    className="relative h-56 w-full cursor-pointer overflow-hidden border-b border-white/10 bg-[#090B10] sm:h-64"
                  >
                    <ProjectPreview project={project} theme={theme} />

                    {/* Subtle gradient overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C1018]/90 via-transparent to-black/25"
                    />

                    {/* Top badges */}
                    <div className="absolute top-3.5 right-3.5 left-3.5 z-10 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border bg-[#090B10]/85 px-3 py-1 text-xs font-medium backdrop-blur-md ${theme.badge}`}
                      >
                        {project.category}
                      </span>

                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#06B6D4]/40 bg-[#090B10]/80 px-2.5 py-1 text-[11px] font-medium text-[#06B6D4] backdrop-blur-md">
                          <Sparkles size={11} />
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#60A5FA] sm:text-2xl">
                          {project.title}
                        </h3>

                        <button
                          type="button"
                          onClick={() => setSelectedProject({ project, theme })}
                          className="shrink-0 cursor-pointer rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-gray-300 transition-colors hover:border-[#2563EB]/40 hover:text-white"
                        >
                          Details
                        </button>
                      </div>

                      <p className="mt-3 text-sm leading-6 text-gray-400 sm:text-[15px]">
                        {project.description}
                      </p>

                      {/* Key Features */}
                      {project.features?.length > 0 && (
                        <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-center gap-2 text-xs text-[#C0C7D1]"
                            >
                              <CheckCircle2
                                size={14}
                                className={`shrink-0 ${theme.checkColor}`}
                              />
                              <span className="truncate">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Tech Stack */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-[#090B10]/85 px-2.5 py-1 text-xs font-medium text-[#C0C7D1] transition-colors hover:border-[#2563EB]/40 hover:text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_18px_rgba(37,99,235,0.35)] transition-all hover:bg-[#1D4ED8] hover:shadow-[0_0_26px_rgba(37,99,235,0.55)] sm:text-sm"
                        >
                          Live Demo
                          <ExternalLink size={14} />
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-[#C0C7D1] transition-all hover:border-[#2563EB]/50 hover:bg-[#2563EB]/10 hover:text-white sm:text-sm"
                        >
                          <GithubIcon size={15} />
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom GitHub CTA */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-12 flex justify-center"
        >
          <a
            href="https://github.com/Bidyasagar1435"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-medium text-[#C0C7D1] transition-all hover:border-[#2563EB]/50 hover:bg-[#2563EB]/10 hover:text-white"
          >
            <FolderGit2 size={17} className="text-[#06B6D4]" />
            <span>Explore more repositories on GitHub</span>
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0C1018] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 cursor-pointer rounded-full border border-white/15 bg-[#090B10]/85 p-2 text-gray-300 backdrop-blur-md transition-colors hover:border-white/30 hover:text-white"
              >
                <X size={18} />
              </button>

              <div className="relative h-56 w-full overflow-hidden border-b border-white/10 bg-[#090B10] sm:h-64">
                <ProjectPreview
                  project={selectedProject.project}
                  theme={selectedProject.theme}
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${selectedProject.theme.badge}`}
                  >
                    {selectedProject.project.category}
                  </span>
                  {selectedProject.project.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#06B6D4]/40 bg-[#06B6D4]/10 px-2.5 py-1 text-xs font-medium text-[#06B6D4]">
                      <Sparkles size={12} />
                      Featured Project
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-4 text-2xl font-bold text-white sm:text-3xl"
                >
                  {selectedProject.project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-300 sm:text-base">
                  {selectedProject.project.description}
                </p>

                {selectedProject.project.features?.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                      Key Features
                    </h4>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {selectedProject.project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-sm text-[#C0C7D1]"
                        >
                          <CheckCircle2
                            size={15}
                            className={`shrink-0 ${selectedProject.theme.checkColor}`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6">
                  <h4 className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    Tech Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-[#090B10] px-3 py-1.5 text-xs font-medium text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  {selectedProject.project.live && (
                    <a
                      href={selectedProject.project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all hover:bg-[#1D4ED8]"
                    >
                      Live Demo
                      <ExternalLink size={15} />
                    </a>
                  )}
                  {selectedProject.project.github && (
                    <a
                      href={selectedProject.project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-[#C0C7D1] transition-all hover:border-[#2563EB]/50 hover:text-white"
                    >
                      <GithubIcon size={16} />
                      View Source
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
