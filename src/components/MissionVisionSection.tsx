"use client";

import { motion } from "framer-motion";
import { Target, Eye, Heart, Users } from "lucide-react";

export const MissionVisionSection = () => {
  const items = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To make programming education accessible, practical, and career-focused for aspiring developers in India and beyond."
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "To become the leading platform that bridges the gap between theoretical knowledge and real-world programming skills."
    },
    {
      icon: Heart,
      title: "Why Choose Us",
      description: "We're a startup built by developers, for developers. We understand the real challenges and provide practical solutions."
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
            Why Choose Us / Mission & Vision
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover what drives Programming Adda and why we're passionate about your success
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300 border border-white/20"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
