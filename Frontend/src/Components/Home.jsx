import React from 'react'
import { IoLogoLinkedin } from "react-icons/io";
import { FaGithub } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";
import { ReactTyped } from "react-typed";
import { DiMongodb } from "react-icons/di";
import { IoLogoJavascript } from "react-icons/io";
import { FaReact } from "react-icons/fa";
import { DiNodejs } from "react-icons/di";
import profileImage from '../assets/profile.jpeg';



function Home() {
  return (
    <>
      {/* Hero Section */}
      <div name="Home" className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
            
            {/* Left Content */}
            <div className="w-full md:w-1/2 space-y-6 order-2 md:order-1 animate-fade-in-up">
              <div className="text-sm md:text-base font-semibold text-purple-400 tracking-widest uppercase">Welcome To My Portfolio</div>
              
              <div className="space-y-2">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  Hi, I'm <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">Abhishek</span>
                </h1>
                <div className="flex items-baseline gap-2 text-2xl md:text-4xl font-bold">
                  <span>A Passionate</span>
                  <ReactTyped 
                    className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
                    strings={["Full Stack Developer", "Problem Solver", "Tech Enthusiast"]}
                    typeSpeed={50}
                    backSpeed={40}
                    loop={true}
                  />
                </div>
              </div>
              
              <p className="text-gray-300 text-lg leading-relaxed max-w-lg">
                I craft beautiful, responsive web applications with modern technologies. Specialized in MERN stack development, creating digital solutions that make an impact.
              </p>

              {/* Tech Stack */}
              <div className="space-y-3">
                <p className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Currently Working With</p>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl hover:scale-110 transition-transform duration-300 shadow-lg">
                    <IoLogoJavascript className="text-2xl md:text-3xl text-white" />
                  </div>
                  <div className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl hover:scale-110 transition-transform duration-300 shadow-lg">
                    <FaReact className="text-2xl md:text-3xl text-white" />
                  </div>
                  <div className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-xl hover:scale-110 transition-transform duration-300 shadow-lg">
                    <DiNodejs className="text-2xl md:text-3xl text-white" />
                  </div>
                  <div className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-xl hover:scale-110 transition-transform duration-300 shadow-lg">
                    <DiMongodb className="text-2xl md:text-3xl text-white" />
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-3 pt-4">
                <p className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Connect With Me</p>
                <div className="flex gap-4">
                  <a href="https://github.com/abhishek-ray483" target="_blank" rel="noopener noreferrer" className="group p-3 bg-white/10 hover:bg-gradient-to-br hover:from-gray-800 hover:to-gray-900 rounded-xl transition-all duration-300 border border-white/20 hover:border-purple-500">
                    <FaGithub className="text-xl md:text-2xl group-hover:text-purple-400 transition-colors" />
                  </a>
                  <a href="https://www.linkedin.com/in/abhi-ray4b437529a/" target="_blank" rel="noopener noreferrer" className="group p-3 bg-white/10 hover:bg-gradient-to-br hover:from-blue-600 hover:to-blue-800 rounded-xl transition-all duration-300 border border-white/20 hover:border-blue-400">
                    <IoLogoLinkedin className="text-xl md:text-2xl group-hover:text-blue-300 transition-colors" />
                  </a>
                 
                  <a href="https://web.telegram.org/a/" target="_blank" rel="noopener noreferrer" className="group p-3 bg-white/10 hover:bg-gradient-to-br hover:from-cyan-600 hover:to-blue-700 rounded-xl transition-all duration-300 border border-white/20 hover:border-cyan-400">
                    <FaTelegramPlane className="text-xl md:text-2xl group-hover:text-cyan-300 transition-colors" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Image (static, modern styling) */}
            <div className="w-full md:w-1/2 order-1 md:order-2 flex justify-center">
              <div className="relative flex items-center justify-center">
                {/* Gradient border wrapper */}
                <div className="p-1 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-full">
                  <img
                    src={profileImage}
                    alt="Abhishek Ray"
                    className="w-64 h-64 md:w-96 md:h-96 object-cover rounded-full shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center mt-16 md:mt-20">
            <div className="animate-bounce">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
