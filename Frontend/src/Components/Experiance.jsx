import React from 'react';
import { BiRightArrowAlt } from "react-icons/bi";

const skills = [
  {
    id: 1,
    category: "Frontend",
    icon: "⚛️",
    technologies: ["React", "HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Responsive Design"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    category: "Backend",
    icon: "🛠️",
    technologies: ["Node.js", "Express.js", "REST APIs", "Authentication",],
    color: "from-green-500 to-emerald-500"
  },
  {
    id: 3,
    category: "Database",
    icon: "🗄️",
    technologies: ["MongoDB",  "Database Optimization",],
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 4,
    category: "Tools & Dev",
    icon: "🔧",
    technologies: ["Git/GitHub", "VS Code", "Vite", "Postman",],
    color: "from-orange-500 to-red-500"
  },
  {
    id: 5,
    category: "Soft Skills",
    icon: "💡",
    technologies: ["Problem Solving","Communication"],
    color: "from-indigo-500 to-blue-500"
  },
  {
    id: 6,
    category: "Expertise",
    icon: "⭐",
    technologies: ["MERN Stack", "Full Stack Development",],
    color: "from-yellow-500 to-orange-500"
  }
];

const Skills = () => {
  return (
    <>
      <div name="Experience" className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          
          {/* Section Title */}
          <div className="mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Skills & <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Expertise</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mb-4"></div>
            <p className="text-gray-300 text-lg max-w-2xl">
              Here are the technologies and skills I've mastered to build exceptional digital experiences.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {skills.map(({ id, category, icon, technologies, color }) => (
              <div 
                key={id} 
                className="group relative animate-fade-in-up"
              >
                {/* Gradient Background Blur */}
                <div className={`absolute inset-0 bg-gradient-to-r ${color} rounded-2xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10`}></div>
                
                {/* Card */}
                <div className={`h-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-gray-700/50 group-hover:border-${color.split(' ')[1]} rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-2xl`}>
                  
                  {/* Icon & Title */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="text-4xl mb-3">{icon}</div>
                      <h3 className="text-2xl font-bold text-white">{category}</h3>
                    </div>
                    <div className={`p-3 bg-gradient-to-br ${color} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                      <BiRightArrowAlt className="text-white text-xl" />
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {technologies.map((tech, index) => (
                      <span key={index} className={`px-3 py-1 bg-gradient-to-r ${color} bg-opacity-20 text-white text-sm font-medium rounded-full border border-opacity-30 hover:bg-opacity-30 transition-all duration-300`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Skills;
