
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-red-600 font-semibold block w-full"
      : "text-gray-700 hover:text-red-600 transition duration-150 block w-full";

  return (
    <div className="w-full">
      {/* 🔺 Top Banner */}
      <div className="bg-red-600 text-white text-center text-xs sm:text-sm py-2 font-medium px-2">
        Wanna meet biggest investors? Join the Webinar on{" "}
        <span className="font-bold">31st July</span>.{" "}
        <a href="#" className="underline hover:text-gray-200">
          Register Now!
        </a>
      </div>

      {/* 🔺 Navbar */}
      <nav className="flex items-center justify-between bg-white px-4 sm:px-6 py-3 shadow-md sticky top-0 z-50">
        {/* Logo */}
        <div className="text-xl sm:text-2xl font-bold text-black">
          Suprans<span className="text-red-600">.</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-gray-700 font-medium items-center">
          <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
          <li className="relative group">
            <NavLink to="/services/dropshipping" className={navLinkClass}>Services</NavLink>
            <ul className="absolute left-0 top-full mt-2 hidden group-hover:flex flex-col bg-white shadow-md rounded-md z-50 w-48">
              <li><NavLink to="/services/dropshipping" className="px-4 py-2 text-gray-800 hover:bg-red-50">Dropshipping</NavLink></li>
              <li><NavLink to="/services/branddevelopment" className="px-4 py-2 text-gray-800 hover:bg-red-50">Brand Development</NavLink></li>
              <li><NavLink to="/services/web-development" className="px-4 py-2 text-gray-800 hover:bg-red-50">Web Development</NavLink></li>
            </ul>
          </li>
          <li><NavLink to="/about" className={navLinkClass}>About</NavLink></li>
          <li><NavLink to="/usllc" className={navLinkClass}>US LLC</NavLink></li>
          <li><NavLink to="/videocall" className={navLinkClass}>Video Call</NavLink></li>
          <li><NavLink to="/watch" className={navLinkClass}>Watch</NavLink></li>
          <li><NavLink to="/cantonchinatravel" className={navLinkClass}>Canton China Travel</NavLink></li>
        </ul>

        {/* CTA Button (Desktop) */}
        <div className="hidden md:block">
          <a
            href="https://connect.suprans.in/#/lumbeeinternationalpvtltd"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full font-semibold shadow-md">
              Book a CALL
            </button>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-red-600"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* 🔺 Mobile Menu (Stacked links ek ke niche ek) */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-6 space-y-4 absolute w-full z-40">
          <NavLink to="/" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Home</NavLink>

          {/* Services Dropdown */}
          <details className="group">
            <summary className="cursor-pointer font-medium hover:text-red-600">Services</summary>
            <ul className="pl-4 mt-2 space-y-2">
              <li><NavLink to="/services/dropshipping" className="block hover:text-red-600" onClick={() => setIsMenuOpen(false)}>Dropshipping</NavLink></li>
              <li><NavLink to="/services/branddevelopment" className="block hover:text-red-600" onClick={() => setIsMenuOpen(false)}>Brand Development</NavLink></li>
              <li><NavLink to="/services/web-development" className="block hover:text-red-600" onClick={() => setIsMenuOpen(false)}>Web Development</NavLink></li>
            </ul>
          </details>

          <NavLink to="/about" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>About</NavLink>
          <NavLink to="/usllc" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>US LLC</NavLink>
          <NavLink to="/videocall" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Video Call</NavLink>
          <NavLink to="/watch" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Watch</NavLink>
          <NavLink to="/cantonchinatravel" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Canton China Travel</NavLink>

          {/* CTA Button Mobile */}
          <a
            href="https://connect.suprans.in/#/lumbeeinternationalpvtltd"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-full font-semibold shadow-md w-full">
              Book a CALL
            </button>
          </a>
        </div>
      )}
    </div>
  );
}
