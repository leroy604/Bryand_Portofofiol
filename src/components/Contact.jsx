import { motion } from "framer-motion"
import { useState } from "react"

function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = (event) => {
    event.preventDefault()

    const subject = encodeURIComponent(`Portfolio message from ${name || "Visitor"}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:bryandtagam@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/50"
    >
      <h2 className="text-4xl md:text-5xl font-black mb-10 text-gray-900 dark:text-white tracking-tight">
        Contact
      </h2>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 p-8">
          <p className="text-gray-700 dark:text-gray-300 text-lg leading-8">
            Interested in working together or discussing a project? Fill out the form and your email client will open with a message to bryandtagam@gmail.com.
          </p>

          <div className="mt-8 space-y-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
                Email
              </p>
              <p className="text-xl font-medium text-gray-900 dark:text-white">
                bryandtagam@gmail.com
              </p>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
                Response
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                This form opens your default mail app so the message is sent directly to my personal inbox.
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 p-8 space-y-6"
        >
          <label className="block">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-gray-900 dark:text-white outline-none transition focus:border-purple-500 dark:focus:border-purple-400"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Your Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-gray-900 dark:text-white outline-none transition focus:border-purple-500 dark:focus:border-purple-400"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Message</span>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
              rows={6}
              className="mt-2 w-full rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-gray-900 dark:text-white outline-none transition focus:border-purple-500 dark:focus:border-purple-400"
            />
          </label>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-2xl font-semibold transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </motion.section>
  )
}

export default Contact