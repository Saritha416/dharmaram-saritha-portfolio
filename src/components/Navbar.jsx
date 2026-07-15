import { useState } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "certifications",
  "contact",
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/80 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 group"
        >
          <img
            src="/logo.png"
            alt="Logo"
            className="w-12 h-12 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
          />

          <div>
            <h2 className="font-bold text-lg text-slate-900">
              Dharmaram Saritha
            </h2>

            <p className="text-xs text-slate-500">
              AI & Data Science
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item}
              to={item}
              smooth
              spy
              duration={500}
              offset={-80}
              activeClass="text-blue-600"
              className="relative capitalize cursor-pointer font-medium text-slate-700 hover:text-blue-600 transition-all duration-300 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-2xl text-slate-700"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white shadow-xl border-t">
          {navLinks.map((item) => (
            <Link
              key={item}
              to={item}
              smooth
              spy
              duration={500}
              offset={-80}
              onClick={() => setOpen(false)}
              className="block px-8 py-4 capitalize border-b hover:bg-slate-100 transition"
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;