import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

import profile from "../assets/images/profile.jpg";
import profileData from "../data/profile";

import Button from "./common/Button";
import StatCard from "./common/StatCard";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center"
    >
      {/* Background Blobs */}

      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-400 blur-3xl opacity-20"></div>

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-cyan-400 blur-3xl opacity-20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-28 w-full">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="inline-block rounded-full bg-blue-100 text-blue-700 px-5 py-2 font-semibold text-sm">
              🚀 Open to Internship Opportunities
            </span>

            <h1 className="mt-8 text-6xl lg:text-7xl font-black text-slate-900 leading-tight">
              {profileData.name}
            </h1>

            <h2 className="mt-5 text-3xl font-semibold text-blue-600">
              {profileData.role}
            </h2>

            <p className="mt-6 text-xl font-medium text-slate-600">
              {profileData.tagline}
            </p>

            <p className="mt-6 max-w-xl leading-8 text-lg text-slate-600">
              {profileData.description}
            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-5">

              <Button href={profileData.resume}>
                <span className="flex items-center gap-2">
                  <FaDownload />
                  Download Resume
                </span>
              </Button>

              <Button
                href="#projects"
                variant="secondary"
              >
                Explore Projects
              </Button>

            </div>

            {/* Social Icons */}

            <div className="mt-8 flex items-center gap-5">

              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-2xl text-slate-700 hover:bg-blue-600 hover:text-white transition"
              >
                <FaGithub />
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-2xl text-slate-700 hover:bg-blue-600 hover:text-white transition"
              >
                <FaLinkedin />
              </a>

            </div>

          </motion.div>

          {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="relative flex justify-center">

              {/* Glow */}
                            <div className="absolute w-[430px] h-[430px] rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-500 opacity-30 blur-3xl animate-pulse"></div>

              {/* Floating Badges */}

              <div className="absolute -left-8 top-16 z-20 rounded-full bg-white px-5 py-2 shadow-xl font-semibold text-blue-600">
                Python
              </div>

              <div className="absolute -right-8 top-32 z-20 rounded-full bg-white px-5 py-2 shadow-xl font-semibold text-cyan-600">
                Artificial Intelligence
              </div>

              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 rounded-full bg-white px-5 py-2 shadow-xl font-semibold text-indigo-600">
                Machine Learning
              </div>

              {/* Profile Image */}

              <img
                src={profile}
                alt={profileData.name}
                className="relative z-10 w-80 h-80 lg:w-96 lg:h-96 rounded-full object-cover border-8 border-white shadow-[0_30px_80px_rgba(37,99,235,0.25)] transition duration-500 hover:scale-105"
              />

            </div>

            {/* Statistics */}

            <div className="grid grid-cols-2 gap-6 mt-14">

              {profileData.stats.map((item) => (
                <StatCard
                  key={item.title}
                  number={item.number}
                  title={item.title}
                />
              ))}

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Hero;


