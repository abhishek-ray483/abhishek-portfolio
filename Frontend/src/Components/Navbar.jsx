import React, { useState } from 'react';
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { Link } from 'react-scroll';
// first profile icon removed
import profileIcon2 from '../assets/profile-icon.jpeg';

function Navbar() {
  const [menu, setMenu] = useState(false);
  
  const navItems = [
    { id: 1, text: "Home" },
    { id: 2, text: "About" },
    { id: 3, text: "Portfolio" },

    { id: 5, text: "Contact" },
  ]

  return (
    <>
      <div className="fixed top-0 left-0 right-0 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-opacity-95 backdrop-blur-md z-50 border-b border-purple-500/30 shadow-lg">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo and Name with Profile Icon */}
            <div className="flex items-center space-x-3 group cursor-pointer">
              {/* only profile icon */}
              <img src={profileIcon2} alt="Profile two" className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover mx-auto" />
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-white text-lg md:text-xl group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-all duration-300">
                AR
              </div>
              <div className="hidden sm:block">
                <h1 className="font-bold text-lg md:text-xl text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
                  Abhishek Ray
                </h1>
                <p className="text-xs md:text-sm text-purple-300 font-medium">Full Stack Developer</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map(({ id, text }) => (
                <Link
                  key={id}
                  to={text}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  className="px-4 py-2 text-gray-300 hover:text-white font-medium rounded-lg transition-all duration-300 hover:bg-white/10 cursor-pointer group relative"
                >
                  {text}
                  <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-3">
              {/* Mobile Menu Toggle */}
              <button 
                onClick={() => setMenu(!menu)}
                className="md:hidden text-white hover:text-purple-400 transition-colors duration-300"
              >
                {menu ? <AiOutlineClose size={28} /> : <AiOutlineMenu size={28} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {menu && (
            <div className="md:hidden pb-4 animate-slide-down">
              <div className="flex flex-col space-y-2">
                {navItems.map(({ id, text }) => (
                  <Link
                    key={id}
                    to={text}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    onClick={() => setMenu(false)}
                    className="px-4 py-3 text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-pink-500/20 rounded-lg transition-all duration-300 cursor-pointer font-medium border border-purple-500/20"
                  >
                    {text}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Navbar;
