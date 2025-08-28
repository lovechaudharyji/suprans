
import { NavLink } from 'react-router-dom';
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa';

export const Footer = () => {
  return (
    <footer className="bg-cover bg-center flex flex-col items-center justify-center px-4 md:px-5 rounded-b-4xl py-10 md:py-20 w-full">

      {/* Main Footer Grid */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 md:gap-8 px-4">
        {/* Company */}
        <div>
          <h3 className="font-bold mb-3">Company</h3>
          <ul className="space-y-2">
            <li><NavLink to="/" className="hover:underline">Home</NavLink></li>
            <li><NavLink to="/pricing" className="hover:underline">Pricing</NavLink></li>
            <li><NavLink to="/faq" className="hover:underline">FAQ</NavLink></li>
          </ul>
        </div>

        {/* Addons */}
        <div>
          <h3 className="font-bold mb-3">Addons Services</h3>
          <ul className="space-y-2">
            <li><NavLink to="/" className="hover:underline">Premium Business Address</NavLink></li>
            <li><NavLink to="/" className="hover:underline">ITIN Application</NavLink></li>
            <li><NavLink to="/" className="hover:underline">Annual Report Filling</NavLink></li>
            <li><NavLink to="/" className="hover:underline">Seller Permit / Resale Certificate</NavLink></li>
          </ul>
        </div>

        {/* More Addons */}
        <div>
          <h3 className="font-bold mb-3 md:visible invisible">More Addons</h3>
          <ul className="space-y-2">
            <li><NavLink to="/" className="hover:underline">US Dedicated IP VPS</NavLink></li>
            <li><NavLink to="/" className="hover:underline">Business Website Setup</NavLink></li>
            <li><NavLink to="/" className="hover:underline">Company Dissolution</NavLink></li>
            <li><NavLink to="/" className="hover:underline">Comapny Amendments</NavLink></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="font-bold mb-3">Legal</h3>
          <ul className="space-y-2">
            <li><NavLink to="/terms" className="hover:underline">Privacy Policy</NavLink></li>
            <li><NavLink to="/terms" className="hover:underline">Terms and Conditions</NavLink></li>
          </ul>
        </div>

        {/* Social Icons */}
        <div>
          <h3 className="font-bold mb-3">Follow us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:scale-125 transition-transform duration-300 text-red-600"><FaFacebookF /></a>
            <a href="#" className="hover:scale-125 transition-transform duration-300 text-red-600"><FaLinkedinIn /></a>
            <a href="#" className="hover:scale-125 transition-transform duration-300 text-red-600"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* WhatsApp Support */}
      <div className="w-full max-w-5xl mx-auto px-4 py-8 text-left">
        <h4 className="text-xl font-semibold text-red-600 mb-2">Instant Support via WhatsApp</h4>
        <p className="text-gray-600 mb-4">Reach out to us directly on WhatsApp for quick support. We're here to help!</p>
        <button className="flex items-center gap-2 px-6 py-2 border border-red-600 text-red-700 rounded-full transition duration-300 transform hover:scale-105 hover:shadow-lg">
          <FaWhatsapp /> WhatsApp Support
        </button>
        <hr className="my-6 border-gray-300" />
      </div>

      {/* Bottom Section */}
      <div className="w-full max-w-6xl mx-auto px-4 pb-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600">
        <div>
          <p>
            Get your U.S. company today, With our expert support at every step, we make it easy to get your company online and running smoothly.
          </p>
          <div className="flex items-center gap-2 mt-4">
            <FaEnvelope /><span>info@leegal.co</span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <FaPhone /><span>+91 9770015304</span>
          </div>
        </div>

        <div className="md:col-span-2">
          <p>© 2025 Leegal. All rights reserved.</p>
          <p className="mt-2">Leegal products may not be available to all customers. Terms of Condition apply and are subject to change.</p>
          <p className="mt-2">
            We are not a law firm, nor can we offer official legal advice. What you see on our website, and any of our communication over email, Whatsapp, Slack, SMS, Zoom call, Intercom, social media is purely for general and educational matters, and should not be taken as official legal advice. By using our website and service, you are explicitly accepting our Terms of Service, Privacy Policy.
          </p>
        </div>
      </div>
    </footer>
  );
};
