import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Download,
  //   Github,
  //   Linkedin,
  //   Instagram,
  Code2,
} from "lucide-react";
import { Floating3DParticles } from "@/components/ui/floating-3d-particles";
import meImg from "@/assets/me.jpeg";

const ROLES = ["Full Stack Developer", "MERN Stack developer", "Programmer"];

function Typewriter({
  words,
  typingSpeed = 85,
  deletingSpeed = 45,
  pauseMs = 1500,
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && text === currentWord) {
      delay = pauseMs;
    } else if (isDeleting && text === "") {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      } else {
        const nextLength = text.length + (isDeleting ? -1 : 1);
        setText(currentWord.slice(0, nextLength));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className="text-[#2563EB]">
      {text}
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[0.1em] animate-pulse bg-[#2563EB]"
      />
    </span>
  );
}

const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#090B10] text-[#C0C7D1]"
    >
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-80 w-96 bg-gradient-to-bl from-[#2563EB]/30 via-[#2563EB]/10 to-transparent blur-[100px]" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-10 px-6 pt-24 pb-12 md:grid-cols-2 md:gap-12 md:px-12 md:py-20">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 order-2 md:order-1"
        >
          {/* Availability badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
            Available for opportunities
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, i am
            <span className="block text-white">Bidyasagar Sahu</span>
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-[#C0C7D1] sm:text-3xl">
            I am a <Typewriter words={ROLES} />
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-6 text-gray-400">
            a passionate full-stack web developer focused on building modern,
            responsive, and user-friendly web applications. I work with React,
            Next.js, Node.js, Express, and MongoDB to create seamless digital
            experiences. I love learning new technologies, solving problems, and
            transforming creative ideas into functional, meaningful, and
            impactful web solutions.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-full border-2 border-blue-500 text-blue-500 px-7 py-3.5 font-semibold hover:bg-[#2563EB] hover:text-white transition-all duration-700"
            >
              Explore Projects
              <ArrowUpRight size={18} />
            </motion.a>

            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#C0C7D1]/30 px-7 py-3.5 font-semibold text-[#C0C7D1] transition-all hover:border-[#2563EB] hover:text-white"
            >
              Download Resume
              <Download size={18} />
            </motion.a>
          </div>
        </motion.div>

        {/* RIGHT PHOTO */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative order-1 flex min-h-[360px] w-full items-center justify-center py-4 md:order-2 md:min-h-[460px]"
        >
          {/* Floating 3D particles behind image */}
          <div className="pointer-events-none absolute -inset-6 z-0 overflow-hidden [mask-image:radial-gradient(closest-side,white_60%,transparent_100%)] sm:-inset-10 lg:-inset-24">
            <Floating3DParticles
              quantity={260}
              color="#3B82F6"
              size={5}
              opacity={0.65}
              drift={0.6}
              depth={0.6}
            />
          </div>

          {/* Profile image */}
          <div className="relative z-10 aspect-square w-64 overflow-hidden rounded-full border-2 border-blue-500/30 shadow-[0_0_50px_rgba(37,99,235,0.25)] sm:w-72 lg:w-100">
            <img
              src={meImg}
              alt="Bidyasagar Sahu - Full Stack Developer"
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Floating code icon */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute right-4 top-8 z-20 rounded-2xl border border-blue-500/30 bg-[#111827]/90 p-4 text-[#2563EB] shadow-xl sm:right-8 lg:right-4 xl:right-8"
          >
            <Code2 size={28} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
