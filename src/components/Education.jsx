import { motion, useReducedMotion } from "motion/react";
import { Award, BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import { educationData } from "@/Data/data";

const CARD_THEMES = [
  {
    borderGradient: "from-[#2563EB]/70 via-[#06B6D4]/45 to-[#8B5CF6]/25",
    borderGlow: "shadow-[0_0_24px_rgba(37,99,235,0.16)]",
    topLine: "from-transparent via-[#2563EB] to-transparent",
    nodeBg: "border-[#2563EB]/50 bg-[#0C1018] text-[#06B6D4] shadow-[0_0_20px_rgba(37,99,235,0.35)]",
    periodBadge: "border-[#2563EB]/35 bg-[#2563EB]/10 text-[#60A5FA]",
    gradeBadge: "border-[#06B6D4]/35 bg-[#06B6D4]/10 text-[#22D3EE]",
    pillHover: "hover:border-[#2563EB]/45 hover:text-white",
  },
  {
    borderGradient: "from-[#06B6D4]/70 via-[#2563EB]/45 to-[#06B6D4]/20",
    borderGlow: "shadow-[0_0_24px_rgba(6,182,212,0.14)]",
    topLine: "from-transparent via-[#06B6D4] to-transparent",
    nodeBg: "border-[#06B6D4]/50 bg-[#0C1018] text-[#22D3EE] shadow-[0_0_20px_rgba(6,182,212,0.3)]",
    periodBadge: "border-[#06B6D4]/35 bg-[#06B6D4]/10 text-[#22D3EE]",
    gradeBadge: "border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-[#A78BFA]",
    pillHover: "hover:border-[#06B6D4]/45 hover:text-white",
  },
];

const Education = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#090B10] py-24 text-[#C0C7D1] md:py-28"
    >
      {/* Subtle ambient background glows */}
      <div className="pointer-events-none absolute top-16 right-1/4 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-10 left-1/4 h-72 w-72 rounded-full bg-[#06B6D4]/10 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-[130px]" />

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
            ACADEMIC JOURNEY
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            My <span className="text-[#2563EB]">Education</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-400 sm:text-lg">
            My education has been a journey of self-discovery and growth. My
            educational details are as follows.
          </p>
        </motion.div>

        {/* Education Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative mx-auto mt-14 max-w-4xl"
        >
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-5 hidden w-px bg-gradient-to-b from-[#2563EB]/70 via-[#06B6D4]/50 to-transparent sm:block"
          />

          <div className="space-y-8">
            {educationData.map((edu, index) => {
              const theme = CARD_THEMES[index % CARD_THEMES.length];

              return (
                <motion.article
                  key={edu.id}
                  variants={itemVariants}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  className="relative flex items-start gap-6 sm:pl-16"
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-6 left-0 z-10 hidden h-10 w-10 items-center justify-center rounded-full border sm:flex ${theme.nodeBg}`}
                  >
                    <GraduationCap size={18} />
                  </div>

                  {/* Education Card */}
                  <div
                    className={`w-full rounded-2xl bg-gradient-to-br p-[1px] ${theme.borderGradient} ${theme.borderGlow}`}
                  >
                    <div className="relative overflow-hidden rounded-[15px] bg-[#0C1018]/95 p-6 backdrop-blur-xl sm:p-8">
                      {/* Top hairline glow */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${theme.topLine}`}
                      />

                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-3.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/15 text-[#06B6D4] sm:hidden">
                            <GraduationCap size={20} />
                          </div>

                          <div>
                            <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                              {edu.degree}
                            </h3>
                            <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#C0C7D1] sm:text-base">
                              <MapPin
                                size={15}
                                className="shrink-0 text-[#06B6D4]"
                              />
                              <span>{edu.institution}</span>
                            </p>
                          </div>
                        </div>

                        {/* Period & Grade Badges */}
                        <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium ${theme.periodBadge}`}
                          >
                            <Calendar size={13} />
                            {edu.period}
                          </span>

                          {edu.grade && (
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${theme.gradeBadge}`}
                            >
                              <Award size={13} />
                              Grade: {edu.grade}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
                        {edu.description}
                      </p>

                      
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
