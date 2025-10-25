"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";

import Link from "next/link";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-r from-amber-900 via-gray-900 to-black">
      {/* Background Pattern */}


      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left space-y-8"
          >
            {/* Badge */}

            <AnimatedButton text="Trusted by Growing Community of Developers" 
              className = "bg-amber-950"
            />

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
            >
              Learn Programming, Build Your Future
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-gray-300 leading-relaxed max-w-2xl"
            >
              Programming education is everywhere. We provide what is rare —{" "}
              <span className="text-white font-semibold">
                A Practical, Community-Driven Learning Experience
              </span>{" "}
              with hands-on projects, peer learning, code reviews, doubt sessions, and real-world applications.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="https://www.youtube.com/@ProgrammingAdda-26"
                target="_blank"
                className="group inline-flex items-center justify-center px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
              >
                Start Learning
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
              href="https://discord.gg/2V9nKGq2"
              target="_blank"
              className="group inline-flex items-center justify-center px-8 py-4 bg-gray-800/50 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-lg hover:bg-gray-700/50 transition-all duration-300 transform hover:scale-105">
                Join us
                <ChevronDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Content - Founder Photo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Animated border container */}
              <motion.div
                initial={{ scale: 0.8, rotate: -5 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 0.5, type: "spring", stiffness: 100 }}
                className="relative p-4"
              >
                {/* Animated stroke border */}
                <motion.div
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.02, 1]
                  }}
                  transition={{ 
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-1"
                >
                  <div className="w-full h-full bg-gradient-to-r from-amber-900 via-gray-900 to-black rounded-3xl"></div>
                </motion.div>

                {/* Main image container */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                  <img 
                    src="/founder.png" 
                    alt="Programming Adda Founder" 
                    className="w-full h-auto object-cover object-center"
                  />
                  {/* Subtle overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                </div>
              </motion.div>
              
              {/* Animated decorative elements */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 0.2
                }}
                className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-80 shadow-lg"
              >
                <div className="absolute inset-2 bg-white/20 rounded-full"></div>
              </motion.div>

              <motion.div
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute -bottom-6 -left-6 w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full opacity-80 shadow-lg"
              >
                <div className="absolute inset-2 bg-white/20 rounded-full"></div>
              </motion.div>

              {/* Floating particles */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  opacity: [0.3, 0.8, 0.3]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut"
                }}
                className="absolute top-1/4 -left-8 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-60"
              ></motion.div>

              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  opacity: [0.4, 0.9, 0.4]
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute top-3/4 -right-8 w-3 h-3 bg-gradient-to-r from-pink-400 to-red-500 rounded-full opacity-60"
              ></motion.div>

              {/* Glow effect */}
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut"
                }}
                className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-xl -z-10"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
