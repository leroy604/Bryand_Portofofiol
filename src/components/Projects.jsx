import ProjectCard from "./ProjectCard"

import portfolioImage from "../assets/portfolio.png"
import elearningImage from "../assets/elearning.png"
import weatherImage from "../assets/weather.png"

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "Modern portfolio website built using React and Tailwind CSS.",
      image: portfolioImage,
      tech1: "React",
      tech2: "Tailwind",
    },

    {
      title: "E-Learning Platform",
      description:
        "Modern online learning platform with authentication and dashboard.",
      image: elearningImage,
      tech1: "React",
      tech2: "Firebase",
    },

    {
      title: "Weather App",
      description:
        "Weather forecast application using APIs and responsive UI.",
      image: weatherImage,
      tech1: "API",
      tech2: "React",
    },
  ]

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/50"
    >
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
          Projects
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            image={project.image}
            tech1={project.tech1}
            tech2={project.tech2}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects