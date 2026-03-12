import React from "react";
import {   FaInstagram, FaLinkedinIn, FaGithub, FaHeart } from "react-icons/fa";
import { Link } from 'react-scroll';

function Footer() {
  return (
    <>
      <footer className="bg-gradient-to-b from-slate-800 to-slate-900 border-t border-gray-700/50 py-16">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          
          {/* Footer Content Grid */}
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            
            {/* Brand Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-white">
                  AR
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">Abhishek Ray</h3>
                  <p className="text-purple-300 text-xs font-medium">Full Stack Developer</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Creating beautiful, functional web applications that make a difference.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-bold text-white text-lg">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="Home" smooth={true} duration={500} className="text-gray-400 hover:text-purple-400 transition-colors duration-300 cursor-pointer flex items-center gap-2">
                    <span className="text-purple-400">→</span> Home
                  </Link>
                </li>
                <li>
                  <Link to="About" smooth={true} duration={500} className="text-gray-400 hover:text-purple-400 transition-colors duration-300 cursor-pointer flex items-center gap-2">
                    <span className="text-purple-400">→</span> About
                  </Link>
                </li>
                <li>
                  <Link to="Portfolio" smooth={true} duration={500} className="text-gray-400 hover:text-purple-400 transition-colors duration-300 cursor-pointer flex items-center gap-2">
                    <span className="text-purple-400">→</span> Portfolio
                  </Link>
                </li>
                <li>
                  <Link to="Contact" smooth={true} duration={500} className="text-gray-400 hover:text-purple-400 transition-colors duration-300 cursor-pointer flex items-center gap-2">
                    <span className="text-purple-400">→</span> Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h4 className="font-bold text-white text-lg">Services</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span> Web Development
                </li>
                <li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span> MERN Stack
                </li>
                <li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span> UI/UX Design
                </li>
                <li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span> Responsive Apps
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="font-bold text-white text-lg">Get In Touch</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="hover:text-cyan-400 transition-colors duration-300">
                  📧 <a href="mailto:abhiray9508@gmail.com">abhiray9508@gmail.com</a>
                </li>
                <li className="hover:text-green-400 transition-colors duration-300">
                  📱 <a href="tel:+919508334483">+91 95083 34483</a>
                </li>
                <li className="flex items-center gap-2 text-yellow-400">
                  📍 India
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700/50 my-8"></div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Copyright */}
            <div className="text-center md:text-left text-gray-400 text-sm">
              <p className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
                <span>&copy; 2024 Abhishek Ray. All rights reserved.</span>
                <span className="flex items-center gap-1">
                  Made with <FaHeart className="text-red-500 animate-pulse" /> by Abhishek
                </span>
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a 
                href="https://github.com/abhishek-ray483" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-gray-700/50 hover:bg-gradient-to-br hover:from-gray-600 hover:to-gray-700 flex items-center justify-center text-gray-300 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <FaGithub />
              </a>
              <a 
                href="https://www.linkedin.com/in/abhi-ray4b437529a/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-blue-700/50 hover:bg-gradient-to-br hover:from-blue-600 hover:to-blue-700 flex items-center justify-center text-gray-300 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <FaLinkedinIn />
              </a>
             
              <a 
                href="https://www.instagram.com/abhi_rray_/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-orange-400 hover:from-pink-600 hover:to-orange-500 flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Back to Top Button */}
          <div className="flex justify-center mt-8">
            <Link 
              to="Home" 
              smooth={true} 
              duration={500}
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 cursor-pointer"
            >
              ↑ Back to Top
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
