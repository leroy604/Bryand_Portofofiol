import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation"

function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden"
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl top-20 left-20 animate-pulse"></div>

      <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>

      {/* SMALL BADGE */}
      <div className="z-10 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-6">
        <p className="text-purple-300 text-sm">
          Available for Freelance & Remote Work
        </p>
      </div>

      {/* TITLE */}
      <h1 className="text-5xl md:text-7xl font-extrabold leading-tight max-w-6xl z-10">
        Hi, I'm
        <span className="text-purple-400"> Bryand </span>
      </h1>

      {/* TYPEWRITER */}
      <div className="text-2xl md:text-4xl font-semibold mt-6 text-slate-900 dark:text-gray-300 z-10">
        <TypeAnimation
          sequence={[
            "Frontend Developer",
            2000,
            "React Developer",
            2000,
            "Python Developer",
            2000,
            "Mobile App Enthusiast",
            2000,
          ]}
          speed={50}
          repeat={Infinity}
        />
      </div>

      {/* DESCRIPTION */}
      <p className="text-gray-700 dark:text-gray-400 text-lg md:text-2xl mt-8 max-w-3xl leading-8 z-10">
        Passionate frontend developer building modern web and mobile applications using React, Vite, Tailwind CSS, Python and modern technologies.
      </p>

      <p className="text-gray-600 dark:text-gray-500 mt-6 text-lg z-10">
        Based in Douala, Cameroon 🇨🇲
      </p>

      {/* BUTTONS */}
      <div className="flex flex-col md:flex-row gap-4 mt-10 z-10">
        <a
          href="#projects"
          className="bg-purple-500 hover:bg-purple-600 px-8 py-4 rounded-2xl font-semibold transition shadow-lg shadow-purple-500/20"
        >
          View Projects
        </a>

        <a
          href="/cv.pdf"
          download
          className="border border-gray-700 px-8 py-4 rounded-2xl hover:bg-gray-900 transition flex items-center gap-2 justify-center"
        >
          Download CV
        </a>
      </div>

      {/* SOCIALS */}
      <div className="flex gap-6 mt-10 z-10">
        <a
          href="https://github.com/leroy604"
          target="_blank"
          className="p-4 rounded-2xl border border-gray-700 hover:bg-gray-900 transition hover:-translate-y-1"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/tagam-bryand-59015b316/"
          target="_blank"
          className="p-4 rounded-2xl border border-gray-700 hover:bg-gray-900 transition hover:-translate-y-1"
        >
          LinkedIn
        </a>
      </div>
    </motion.section>
  )
}

export default Hero