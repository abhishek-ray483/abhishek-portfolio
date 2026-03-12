import React from 'react';
import { useForm } from 'react-hook-form';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    // Here you would typically send the form data to your backend
    alert('Thank you for your message! I will get back to you soon.');
  };

  return (
    <>
      <div name="Contact" className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          
          {/* Section Title */}
          <div className="mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Get In <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Touch</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4"></div>
            <p className="text-gray-300 text-lg max-w-2xl">
              Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to new opportunities.
            </p>
          </div>

          {/* Contact Content */}
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Left Column - Contact Info */}
            <div className="space-y-8 animate-fade-in-left">
              
              {/* Contact Methods */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

                {/* Email */}
                <a href="mailto:abhiray9508@gmail.com" className="group flex items-start gap-4 p-4 bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-xl hover:border-purple-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                    <FaEnvelope className="text-white text-lg" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">Email</h4>
                    <p className="text-gray-400 group-hover:text-purple-300 transition-colors duration-300">abhiray9508@gmail.com</p>
                  </div>
                </a>

                {/* Phone */}
                <a href="tel:+919508334483" className="group flex items-start gap-4 p-4 bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-500/30 rounded-xl hover:border-blue-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                    <FaPhone className="text-white text-lg" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">Phone</h4>
                    <p className="text-gray-400 group-hover:text-blue-300 transition-colors duration-300">+91 95083 34483</p>
                  </div>
                </a>

                {/* Location */}
                <div className="group flex items-start gap-4 p-4 bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-500/30 rounded-xl hover:border-green-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/20">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300">
                    <FaMapMarkerAlt className="text-white text-lg" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">Location</h4>
                    <p className="text-gray-400">India</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Follow Me</h3>
                <div className="flex gap-4">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-900 hover:from-gray-600 hover:to-gray-800 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-gray-500/50">
                    <FaGithub className="text-lg" />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-900 hover:from-blue-500 hover:to-blue-800 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-blue-500/50">
                    <FaLinkedin className="text-lg" />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-400 hover:from-pink-600 hover:to-orange-500 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-pink-500/50">
                    <FaInstagram className="text-lg" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="animate-fade-in-right">
              <form onSubmit={handleSubmit(onSubmit)} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-gray-700/50 rounded-2xl p-8 md:p-10 space-y-6 hover:border-gray-500/80 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white">Send Me A Message</h3>

                {/* Full Name */}
                <div className="space-y-2">
                  <label className="block text-white font-semibold">Full Name</label>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-slate-700/50 border border-gray-600/50 hover:border-gray-500 focus:border-purple-500 text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-300"
                  />
                  {errors.name && <p className="text-red-400 text-sm">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="block text-white font-semibold">Email Address</label>
                  <input
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Please enter a valid email'
                      }
                    })}
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 bg-slate-700/50 border border-gray-600/50 hover:border-gray-500 focus:border-purple-500 text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-300"
                  />
                  {errors.email && <p className="text-red-400 text-sm">{errors.email.message}</p>}
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label className="block text-white font-semibold">Subject</label>
                  <input
                    {...register('subject', { required: 'Subject is required' })}
                    type="text"
                    placeholder="Project Discussion"
                    className="w-full px-4 py-3 bg-slate-700/50 border border-gray-600/50 hover:border-gray-500 focus:border-purple-500 text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-300"
                  />
                  {errors.subject && <p className="text-red-400 text-sm">{errors.subject.message}</p>}
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="block text-white font-semibold">Message</label>
                  <textarea
                    {...register('message', { required: 'Message is required' })}
                    rows="5"
                    placeholder="Tell me about your project or inquiry..."
                    className="w-full px-4 py-3 bg-slate-700/50 border border-gray-600/50 hover:border-gray-500 focus:border-purple-500 text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-300 resize-none"
                  />
                  {errors.message && <p className="text-red-400 text-sm">{errors.message.message}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 hover:scale-105 transform"
                >
                  Send Message
                </button>

                <p className="text-gray-400 text-sm text-center">I'll get back to you within 24 hours</p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
