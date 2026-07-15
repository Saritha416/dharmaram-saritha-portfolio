import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCalendarAlt, FaGraduationCap } from "react-icons/fa";

function TimelineItem({
  title,
  company,
  location,
  duration,
  score,
  description,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="relative pl-14 pb-12"
    >
      {/* Timeline Line */}
      <div className="absolute left-6 top-0 h-full w-0.5 bg-blue-200"></div>

      {/* Timeline Circle */}
      <div className="absolute left-3 top-4 w-6 h-6 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 border-4 border-white shadow-lg"></div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

        {/* Degree / Role */}
        <h3 className="text-2xl font-bold text-slate-900">
          {title}
        </h3>

        {/* Institution / Company */}
        {company && (
          <p className="mt-2 text-lg font-semibold text-blue-600">
            {company}
          </p>
        )}

        {/* Location */}
        {location && (
          <div className="mt-4 flex items-center gap-2 text-slate-500">
            <FaMapMarkerAlt className="text-blue-500" />
            <span>{location}</span>
          </div>
        )}

        {/* Duration */}
        {duration && (
          <div className="mt-3 flex items-center gap-2 text-slate-500">
            <FaCalendarAlt className="text-blue-500" />
            <span>{duration}</span>
          </div>
        )}

        {/* Score */}
        {score && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700">
            <FaGraduationCap />
            <span>{score}</span>
          </div>
        )}

        {/* Description */}
        {description && (
          <p className="mt-6 leading-7 text-slate-600">
            {description}
          </p>
        )}

      </div>
    </motion.div>
  );
}

export default TimelineItem;