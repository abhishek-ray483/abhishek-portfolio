import React from 'react';
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const cardItem = [
  {
    id: 1,
    name: 'Food Discovery Platform',
    description: 'A fully functional food discovery platform built with the MERN stack featuring reel-style food browsing, user authentication, food partner accounts, food upload functionality, and a responsive user interface for seamless food exploration.',
    tags: ['React', 'Node.js', 'MongoDB',],
    githubLink: 'https://github.com/abhishek-ray483/project-food-view',
    liveLink: 'https://example-food-view.com',
    
    color: 'from-blue-600 to-blue-400'
  },
  
];

const Portfolio = () => {
  return (
    <>
      <div name="Portfolio" className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          
          {/* Section Header */}
          <div className="mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Featured <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4"></div>
            <p className="text-gray-300 text-lg max-w-2xl">
              Here are some of my recent projects.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {cardItem.map(({ id, name, description, tags, githubLink, liveLink, color }) => (
              <div 
                key={id} 
                className="group relative h-full animate-fade-in-up"
              >
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${color} rounded-2xl blur-2xl opacity-0 group-hover:opacity-30 transition-all duration-500 -z-10`}></div>

                {/* Card */}
                <div className="h-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-gray-700/50 group-hover:border-gray-500/80 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl flex flex-col">
                  
                  {/* Image Placeholder with Gradient (now also displays project name) */}
                  <div className={`h-48 bg-gradient-to-br ${color} relative overflow-hidden group-hover:scale-105 transition-transform duration-500`}>
                    {/* Title overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <h3 className="text-white text-xl font-bold text-center px-4">{name}</h3>
                    </div>
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute top-4 right-4 text-white/50">
                        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v2h8v-2zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3h2v3h-2zM2 15v3h2v-3H2z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6 md:p-8 flex flex-col">
  

                    {/* Description */}
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-4 flex-1">
                      {description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {tags.map((tag, idx) => (
                        <span 
                          key={idx}
                          className="px-3 py-1 bg-gray-700/50 hover:bg-gray-600/70 text-gray-300 hover:text-white text-xs md:text-sm rounded-full border border-gray-600/50 transition-all duration-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4 pt-4 border-t border-gray-700/30">
                      <a 
                        href={githubLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg group/btn"
                      >
                        <FaGithub className="group-hover/btn:scale-110 transition-transform" />
                        <span className="hidden sm:inline">Code</span>
                      </a>
                      <a 
                        href={liveLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r ${color} hover:shadow-lg hover:shadow-current text-white font-semibold rounded-lg transition-all duration-300 group/btn`}
                      >
                        <FaExternalLinkAlt className="group-hover/btn:scale-110 transition-transform" />
                        <span className="hidden sm:inline">Live</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View More Projects */}
          <div className="flex justify-center mt-16 animate-fade-in-up">
            <a 
              href="https://github.com/abhishek-ray483"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105"
            >
              View More Projects on GitHub →
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Portfolio;
