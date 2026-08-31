import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation"

function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800"
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute w-96 h-96 bg-slate-400/10 dark:bg-slate-500/20 rounded-full blur-3xl top-20 left-20 animate-pulse"></div>

      <div className="absolute w-96 h-96 bg-slate-300/10 dark:bg-slate-500/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>

      {/* SMALL BADGE */}
      <div className="z-10 px-4 py-2 rounded-full border border-slate-300 dark:border-slate-500/30 bg-slate-50 dark:bg-slate-500/10 mb-6">
        <p className="text-slate-600 dark:text-slate-300 text-sm">
          Available for Freelance & Remote Work
        </p>
      </div>

      {/* TITLE */}
      <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tight max-w-6xl z-10 text-gray-900 dark:text-white">
        Hi, I'm
        <span className="text-slate-700 dark:text-slate-200 font-black"> Bryand </span>
      </h1>

      {/* TYPEWRITER */}
      <div className="text-2xl md:text-4xl font-bold mt-6 text-gray-800 dark:text-gray-200 z-10 tracking-wide">
        <TypeAnimation
          sequence={[
            "React Developer",
            2000,
            "Mobile Developer",
            2000,
          ]}
          speed={50}
          repeat={Infinity}
        />
      </div>

      {/* DESCRIPTION */}
      <p className="text-gray-600 dark:text-gray-300 text-lg md:text-2xl mt-8 max-w-3xl leading-relaxed z-10 font-medium">
        5th-year engineering student at IST Saint Jean, passionate about building clean, efficient, and scalable applications. I love turning ideas into real-world solutions using React, Python and mobile technologies — always eager to learn and grow as a developer.
      </p>

      <p className="text-gray-500 dark:text-gray-400 mt-6 text-lg z-10 font-medium tracking-wide">
        Based in Douala, Cameroon 🇨🇲
      </p>

      {/* BUTTONS */}
      <div className="flex flex-col md:flex-row gap-4 mt-10 z-10">
        <a
          href="#projects"
          className="bg-slate-700 hover:bg-slate-800 dark:bg-slate-200 dark:hover:bg-white dark:text-gray-900 px-8 py-4 rounded-2xl font-semibold transition shadow-lg shadow-slate-500/20 text-white"
        >
          View Projects
        </a>

        <a
          href="/cv.pdf"
          download
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-8 py-4 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-700 transition flex items-center gap-2 justify-center text-gray-900 dark:text-white"
        >
          Download CV
        </a>
      </div>

      {/* SOCIALS */}
      <div className="flex gap-6 mt-10 z-10">
        <a
          href="https://github.com/leroy604"
          target="_blank"
          className="p-4 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition hover:-translate-y-1 text-gray-900 dark:text-white"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/tagam-bryand-59015b316/"
          target="_blank"
          className="p-4 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition hover:-translate-y-1 text-gray-900 dark:text-white"
        >
          LinkedIn
        </a>
      </div>
    </motion.section>
  )
}

export default Hero