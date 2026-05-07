function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-700 py-10 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white">
            Bryand.dev
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            © 2025 Tagam Signe Gildes Bryand
          </p>
        </div>

        <div className="flex gap-4">
          <a
            href="https://github.com/leroy604"
            target="_blank"
            className="p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition text-gray-900 dark:text-white"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/tagam-bryand-59015b316/"
            target="_blank"
            className="p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition text-gray-900 dark:text-white"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer