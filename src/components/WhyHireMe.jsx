import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLightbulb,
  FaUsers,
  FaRocket,
} from "react-icons/fa";
import SectionHeading from "./common/SectionHeading";

const cards = [
  {
    title: "Strong Academic Foundation",
    description:
      "Maintaining a CGPA of 9.1 while continuously learning Artificial Intelligence, Machine Learning, and Data Science.",
    icon: FaGraduationCap,
  },

  {
    title: "Hands-on Project Experience",
    description:
      "Developed AI, Machine Learning, Computer Vision, and Full Stack projects that solve real-world problems using modern technologies.",
    icon: FaLightbulb,
  },

  {
    title: "Leadership & Teamwork",
    description:
      "Served as Class Representative and actively contributed as an IEEE Computational Intelligence Society (CIS) member, strengthening leadership and collaboration skills.",
    icon: FaUsers,
  },

  {
    title: "Continuous Learner",
    description:
      "Completed internships, certifications, workshops, and continuously explore emerging AI technologies to stay industry-ready.",
    icon: FaRocket,
  },
];

function WhyHireMe() {
  return (
    <section
      id="whyhireme"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-8">

        <SectionHeading
          subtitle="WHY HIRE ME"
          title="What Makes Me a Strong Candidate?"
          description="A combination of strong academics, practical experience, leadership, and continuous learning enables me to contribute effectively from day one."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                whileHover={{
                  y: -8,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="bg-white rounded-3xl border border-slate-200 shadow-lg hover:shadow-2xl p-8"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white text-3xl mb-6">
                  <Icon />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {card.title}
                </h3>

                <p className="text-slate-600 mt-4 leading-7">
                  {card.description}
                </p>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default WhyHireMe;