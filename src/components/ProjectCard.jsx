import { motion } from "framer-motion"

function ProjectCard({
  title,
  description,
  image,
  tech1,
  tech2,
}) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        rotateX: 5,
        rotateY: 5,
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-gray-900/60 border border-gray-200 dark:border-gray-800 p-6 rounded-3xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-gray-900/10 dark:hover:shadow-gray-900 transition duration-300"
    >
      <div className="overflow-hidden rounded-2xl mb-6">
        <img
          src={image}
          alt={title}
          className="h-48 w-full object-cover"
        />
      </div>

      <h3 className="text-2xl font-semibold mb-4 text-slate-900 dark:text-white">
        {title}
      </h3>

      <p className="text-slate-700 dark:text-gray-400 leading-7">
        {description}
      </p>

      <div className="flex gap-3 mt-6 flex-wrap">
        <span className="bg-slate-100 dark:bg-black border border-gray-200 dark:border-gray-700 px-3 py-1 rounded-lg text-sm text-slate-900 dark:text-gray-100">
          {tech1}
        </span>

        <span className="bg-slate-100 dark:bg-black border border-gray-200 dark:border-gray-700 px-3 py-1 rounded-lg text-sm text-slate-900 dark:text-gray-100">
          {tech2}
        </span>
      </div>
    </motion.div>
  )
}

export default ProjectCard