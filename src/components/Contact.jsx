import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaBriefcase,
  FaDownload,
} from "react-icons/fa";

import SectionHeading from "./common/SectionHeading";
import contact from "../data/contact";

function Contact() {
  const contactCards = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: contact.email,
      button: "Send Email",
      link: `mailto:${contact.email}`,
    },
    {
      icon: <FaGithub />,
      title: "GitHub",
      value: "github.com/Saritha416",
      button: "View GitHub",
      link: contact.github,
    },
    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      value: "linkedin.com/in/dharmaram-saritha-ba99a2373",
      button: "Visit LinkedIn",
      link: contact.linkedin,
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: contact.location,
      button: null,
      link: null,
    },
    {
     icon: <FaBriefcase />,
     title: "Availability",
     value: contact.availability,
     button: null,
     link: null,
   },
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        <SectionHeading
          subtitle="CONTACT"
          title="Let's Connect"
          description="I'm always open to internship opportunities, AI/ML collaborations, innovative projects, and meaningful conversations. Feel free to reach out!"
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {contactCards.map((item, index) => (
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
                y: -10,
                scale: 1.02,
              }}
              className="rounded-3xl border border-slate-200 hover:border-blue-400 bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white text-3xl mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-4 text-blue-600 font-medium break-all leading-7">
                {item.value}
              </p>

              {item.link && (
                <a
                  href={item.link}
                  target={item.title === "Email" ? "_self" : "_blank"}
                  rel="noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  {item.title === "Availability" && <FaDownload />}
                  {item.button}
                </a>
              )}

            </motion.div>
          ))}

        </div>

        {/* Bottom Resume CTA */}

        <div className="mt-16 text-center">

          <p className="text-slate-600 text-lg mb-6">
            Looking for an AI & Machine Learning intern?
            Let's build something amazing together.
          </p>

          <a
            href={contact.resume}
            className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 text-white font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <FaDownload />
            Download Resume
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;