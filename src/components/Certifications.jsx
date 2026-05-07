import { motion } from "framer-motion"

const certifications = [
  {
    title: "Fortinet NSE 1",
    issuer: "Fortinet",
    date: "2025",
  },
  {
    title: "Fortinet NSE 2",
    issuer: "Fortinet",
    date: "2025",
  },
  {
    title: "Python Certification",
    issuer: "Online Training",
    date: "2025",
  },
  {
    title: "JavaScript Certification",
    issuer: "Online Training",
    date: "2025",
  },
  {
    title: "Machine Learning Badge Attestation",
    issuer: "Online Training",
    date: "2025",
  },
]

function Certifications() {
  return (
    <motion.section
      id="certifications"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50"
    >
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
          Certifications
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((cert) => (
          <div
            key={cert.title}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-3xl p-8 shadow-sm dark:shadow-none hover:shadow-md dark:hover:bg-gray-750 transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {cert.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mt-3">
              {cert.issuer}
            </p>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              {cert.date}
            </p>
          </div>
        ))}
      </div>
    </motion.section>
  )
}

export default Certifications