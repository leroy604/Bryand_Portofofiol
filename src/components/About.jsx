import { motion } from "framer-motion"

function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-200 dark:border-gray-800 bg-slate-100 dark:bg-black/20"
    >
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
          About Me
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-gray-700 dark:text-gray-400 leading-8 text-lg">
            I am a passionate developer building modern, responsive web, mobile, and backend applications.
          </p>

          <p className="text-gray-700 dark:text-gray-400 leading-8 text-lg mt-6">
            I enjoy learning new technologies, improving my design skills and creating projects that solve real problems with Python, Spring Boot, Docker, Flutter and React.
          </p>
        </div>

        <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded-3xl p-8">
          <h3 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">
            Skills
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-700 p-4 rounded-2xl text-slate-900 dark:text-gray-100">
              HTML
            </div>

            <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-700 p-4 rounded-2xl text-slate-900 dark:text-gray-100">
              CSS
            </div>

            <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-700 p-4 rounded-2xl text-slate-900 dark:text-gray-100">
              JavaScript
            </div>

            <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-700 p-4 rounded-2xl text-slate-900 dark:text-gray-100">
              React
            </div>

            <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-700 p-4 rounded-2xl text-slate-900 dark:text-gray-100">
              Python
            </div>

            <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-700 p-4 rounded-2xl text-slate-900 dark:text-gray-100">
              Spring Boot
            </div>

            <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-700 p-4 rounded-2xl text-slate-900 dark:text-gray-100">
              Docker
            </div>

            <div className="bg-white dark:bg-black border border-gray-200 dark:border-gray-700 p-4 rounded-2xl text-slate-900 dark:text-gray-100">
              Flutter
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default About