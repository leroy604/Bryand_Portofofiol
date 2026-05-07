function Footer() {
  return (
    <footer className="border-t border-gray-800 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-2xl font-bold">
            Bryand.dev
          </h2>

          <p className="text-gray-500 mt-2">
            © 2025 Tagam Signe Gildes Bryand
          </p>
        </div>

        <div className="flex gap-4">
          <a
            href="https://github.com/leroy604"
            target="_blank"
            className="p-3 rounded-xl border border-gray-700 hover:bg-gray-900 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/tagam-bryand-59015b316/"
            target="_blank"
            className="p-3 rounded-xl border border-gray-700 hover:bg-gray-900 transition"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer