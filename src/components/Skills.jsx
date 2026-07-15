import skills from "../data/skills";
import SectionHeading from "./common/SectionHeading";
import { motion } from "framer-motion";

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="max-w-7xl mx-auto px-8">

        <SectionHeading
          subtitle="TECHNICAL SKILLS"
          title="Skills & Technologies"
          description="Technologies, programming languages, AI tools and platforms that I use to build intelligent applications."
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {skills.map((skill, index) => (

            <motion.div
              key={skill.category}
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
              className="rounded-3xl bg-white border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >

              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-5">

                <h3 className="text-xl font-bold text-white">
                  {skill.category}
                </h3>

              </div>

              <div className="p-6 flex flex-wrap gap-3">

                {skill.items.map((item) => (

                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-slate-100 hover:bg-blue-600 hover:text-white transition-all duration-300 font-medium"
                  >
                    {item}
                  </span>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;