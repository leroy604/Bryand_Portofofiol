function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">
        <h1 className="text-2xl font-black tracking-wide text-gray-900 dark:text-white">
          Bryand.dev
        </h1>

        <div className="flex items-center gap-6 text-sm md:text-base text-gray-700 dark:text-gray-300">
          <a href="#about" className="hover:text-gray-900 dark:hover:text-gray-100 transition">
            About
          </a>

          <a href="#projects" className="hover:text-gray-900 dark:hover:text-gray-100 transition">
            Projects
          </a>

          <a href="#certifications" className="hover:text-gray-900 dark:hover:text-gray-100 transition">
            Certifications
          </a>

          <a href="#contact" className="hover:text-gray-900 dark:hover:text-gray-100 transition">
            Contact
          </a>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar