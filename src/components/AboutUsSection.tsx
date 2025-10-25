"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";

export const AboutUsSection = () => {
  const teamMembers = [
    {
      name: "Gaurav Singh",
      role: "Founder & Lead Developer",
      image: "/founder.png",
      description: "Full-stack developer and AI enthusiast. Passionate about teaching programming and building innovative solutions.",
      social: {
        github: "https://github.com/singh-gaurav04",
        linkedin: "https://linkedin.com/in/gaurav26lnct/",
        twitter: "#"
      }
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-amber-900 via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Meet Our Team
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            The passionate developers and Mentors behind Programming Adda, dedicated to your learning journey
          </p>
        </motion.div>

        <div className="flex justify-center">
          <div className="max-w-sm w-full ">
          {teamMembers.map((member, index) => {
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 hover:border-white/40"
              >
                {/* Team Member Image */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-28 h-28 rounded-full object-cover border-4 border-white/20 shadow-lg"
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Team Member Info */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-400 font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="text-gray-300 leading-relaxed text-sm mb-6">
                    {member.description}
                  </p>

                  {/* Social Links */}
                  <div className="flex justify-center space-x-4">
                    <a
                      href={member.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                    >
                      <Github className="w-5 h-5 text-gray-300 group-hover:text-white" />
                    </a>
                    <a
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gray-700/50 hover:bg-blue-600/50 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                    >
                      <Linkedin className="w-5 h-5 text-gray-300 group-hover:text-white" />
                    </a>
                    <a
                      href={member.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gray-700/50 hover:bg-blue-400/50 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                    >
                      <Twitter className="w-5 h-5 text-gray-300 group-hover:text-white" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
          </div>
        </div>

        {/* Additional About Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg max-w-4xl mx-auto border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-6">
              Our Mission
            </h3>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Programming Adda was founded by a team of student developers who believe that programming 
              education should be practical, accessible, and focused on real-world skills. We understand the 
              challenges of learning to code because we've been there ourselves.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Our team combines years of industry experience with a passion for teaching. We're not just 
              another online learning platform – we're a community of developers who believe in the power 
              of hands-on learning, peer support, and mentorship. Join us and let's build your programming 
              career together.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
