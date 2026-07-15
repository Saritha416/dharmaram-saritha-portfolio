import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative overflow-hidden">

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition duration-300"></div>

        {/* Featured Badge */}
        {project.featured && (
          <span className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg">
            ⭐ Featured
          </span>
        )}

        {/* Category Badge */}
        <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-semibold px-4 py-2 rounded-full shadow-lg">
          {project.category}
        </span>

      </div>

      {/* Content */}
      <div className="p-8">

        <h3 className="text-2xl font-bold text-slate-900">
          {project.title}
        </h3>

        <p className="mt-4 text-slate-600 leading-7">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-3 mt-6">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm font-medium transition-all duration-300 group-hover:bg-blue-100"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap gap-4">

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-white font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <FaGithub />
            GitHub
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border-2 border-blue-600 px-6 py-3 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
            >
              <FaExternalLinkAlt />
              Live Demo
            </a>
          )}

        </div>

      </div>
    </motion.div>
  );
}

export default ProjectCard;