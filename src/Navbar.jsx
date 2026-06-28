import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-900 border-b-2 border-yellow-400">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          {/* <img
            src="./src/assets/logo.png"
            alt="Logo"
            className="w-12 h-12 rounded-full object-cover"
          /> */}

          <h1 className="text-2xl font-bold text-yellow-400">
            Rohan
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          <li>
            <a href="#home" className="hover:text-yellow-400 duration-300">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-yellow-400 duration-300">
              About
            </a>
          </li>

          <li>
            <a href="#resume" className="hover:text-yellow-400 duration-300">
              Resume
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-yellow-400 duration-300">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-yellow-400 duration-300">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-yellow-400"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gray-900 border-t border-yellow-400">
          <ul className="flex flex-col items-center py-5 gap-5 text-white">
            <li>
              <a href="#home">Home</a>
            </li>

            <li>
              <a href="#">About</a>
            </li>

            <li>
              <a href="#resume">Resume</a>
            </li>

            <li>
              <a href="#projects">Projects</a>
            </li>

            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;