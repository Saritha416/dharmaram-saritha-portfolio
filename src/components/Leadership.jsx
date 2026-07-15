import { motion } from "framer-motion";
import { FaUsers, FaAward } from "react-icons/fa";
import SectionHeading from "./common/SectionHeading";
import leadership from "../data/leadership";

function Leadership() {
  return (
    <section
      id="leadership"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        <SectionHeading
          subtitle="LEADERSHIP"
          title="Leadership & Professional Growth"
          description="Experiences that strengthened my leadership, teamwork, communication, and professional development."
        />

        <div className="grid md:grid-cols-2 gap-8">

          {leadership.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
              }}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white text-3xl mb-6">
                {index === 0 ? <FaUsers /> : <FaAward />}
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-2 font-semibold text-blue-600">
                {item.organization}
              </p>

              <p className="mt-5 leading-8 text-slate-600">
                {item.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Leadership;