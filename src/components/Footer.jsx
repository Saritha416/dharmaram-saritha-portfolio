import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

import profile from "../data/profile";
import contact from "../data/contact";

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* About */}

          <div>

            <h2 className="text-3xl font-bold">
              Dharmaram Saritha
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Aspiring AI & Machine Learning Engineer passionate about
              building intelligent AI solutions that solve real-world
              problems through Artificial Intelligence, Machine Learning,
              and Data Science.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-slate-300">

              <a href="#home" className="hover:text-cyan-400 transition">
                Home
              </a>

              <a href="#about" className="hover:text-cyan-400 transition">
                About
              </a>

              <a href="#skills" className="hover:text-cyan-400 transition">
                Skills
              </a>

              <a href="#projects" className="hover:text-cyan-400 transition">
                Projects
              </a>

              <a href="#contact" className="hover:text-cyan-400 transition">
                Contact
              </a>

            </div>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-xl font-semibold mb-6">
              Connect With Me
            </h3>

            <div className="flex gap-5">

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center text-2xl transition duration-300"
              >
                <FaGithub />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center text-2xl transition duration-300"
              >
                <FaLinkedin />
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center text-2xl transition duration-300"
              >
                <FaEnvelope />
              </a>

              <button
                onClick={scrollTop}
                className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center text-2xl transition duration-300"
              >
                <FaArrowUp />
              </button>

            </div>

            <p className="mt-6 text-slate-300 break-all">
              {contact.email}
            </p>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-14 border-t border-slate-700 pt-8 text-center">

          <p className="text-slate-400">
            © {currentYear} Dharmaram Saritha. All Rights Reserved.
          </p>

          <p className="mt-3 text-slate-500">
            Built with React • Vite • Tailwind CSS • Framer Motion
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;