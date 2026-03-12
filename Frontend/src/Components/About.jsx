import React from "react";
import { FaGraduationCap, FaBriefcase, FaTrophy, FaBullseye } from "react-icons/fa";

function About() {
  const education = [
    {
      id: 1,
      title: "BCA (Bachelor of Computer Applications)",
      institution: "Maharishi Markandeshwar deemed to be University",
      duration: "2022 - 2025",
      description: "Completed undergraduate studies with focus on programming, database management, and software development.",
      icon: FaGraduationCap
    },
    {
      id: 2,
      title: "MCA (Master of Computer Applications)",
      institution: "Maharishi Markandeshwar deemed to be University",
      duration: "2025 - Present",
      description: "Currently pursuing post-graduate studies, building advanced knowledge in full-stack development.",
      icon: FaGraduationCap
    },
  ];

  

  return (
    <>
      <div name="About" className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          
          {/* Section Title */}
          <div className="mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
          </div>

          {/* Main About Content */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            
            {/* Left Column */}
            <div className="space-y-6 animate-fade-in-left">
              <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/30 rounded-2xl p-6 hover:border-purple-400/60 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-4">Who Am I?</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Hello! I'm Abhishek Ray, a passionate Full Stack Developer I enjoy building clean, responsive, and user-friendly web applications. I have been working with technologies like HTML, CSS, JavaScript, React, Node.js, and MongoDB while developing personal projects and improving my development skills.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  As a fresher, I am eager to learn, grow, and contribute to real-world projects where I can apply my skills and gain professional experience.
                </p>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6 animate-fade-in-right">
              <div className="bg-gradient-to-br from-blue-900/40 to-cyan-900/40 border border-blue-500/30 rounded-2xl p-6 hover:border-blue-400/60 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-4">My Mission</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  My goal is to start my career as a software developer where I can apply my technical skills and continue learning from experienced professionals.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                    Build clean and efficient web applications 
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                    Create responsive and user-friendly interfaces
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                    Continuously learn new technologies
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                     Apply my skills to solve real-world problems
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div className="mb-16 animate-fade-in-up">
            <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <FaGraduationCap className="text-purple-400" />
              Education & Training
            </h3>
            <div className="grid gap-6">
              {education.map((item) => (
                <div key={item.id} className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <item.icon className="text-white text-lg" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">{item.title}</h4>
                      <p className="text-purple-300 font-semibold">{item.institution}</p>
                      <p className="text-gray-400 text-sm">{item.duration}</p>
                      {item.description && (
                        <p className="text-gray-300 mt-2">{item.description}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience section removed; details available in Education section above */}

          {/* Goals Section (updated for fresher) */}
          <div className="animate-fade-in-up mb-16">
            <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <FaBullseye className="text-green-400" />
              Future Goals
            </h3>
            <ul className="space-y-4 text-gray-300 max-w-2xl">
              <li className="flex items-start gap-3">
                <span className="text-green-400 mt-1">→</span>
                <span>Grow as a developer by learning from real industry experience.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-400 mt-1">→</span>
                <span> Strengthen my skills in modern web development technologies.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-400 mt-1">→</span>
                <span>Work on projects that improve my practical knowledge and coding standards.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-400 mt-1">→</span>
                <span>Develop applications that are efficient, responsive, and user-friendly.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;