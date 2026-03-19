"use client"

import { motion } from "framer-motion"
import { Code2, Palette, Smartphone, Database, Globe, Zap, Flame, Boxes } from "lucide-react"

const techStack = [
  { name: "React", icon: Code2, color: "#61DAFB" },
  { name: "Node.js", icon: Zap, color: "#339933" },
  { name: "MongoDB", icon: Database, color: "#47A248" },
  { name: "React Native", icon: Smartphone, color: "#61DAFB" },
  { name: "Next.js", icon: Globe, color: "#ffffff" },
  { name: "Tailwind", icon: Palette, color: "#06B6D4" },
  { name: "WordPress", icon: Boxes, color: "#21759B" },
  { name: "Firebase", icon: Flame, color: "#F59E0B" },
]

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(124, 58, 237, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124, 58, 237, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            About <span className="text-[#7C3AED]">Me</span>
          </h2>
          <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#7C3AED] to-[#3B82F6]" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div
              className="p-5 sm:p-6 lg:p-8 rounded-2xl backdrop-blur-md border border-white/10"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
              }}
            >
              <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed mb-4 sm:mb-6">
                I&apos;m a Full Stack Developer from Jamshedpur, currently pursuing B.Tech in Computer Science at Arka Jain University. I build fast, clean, and modern web and mobile applications that actually work — not just look good.
              </p>
              <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed">
                From MERN stack web apps to React Native mobile apps, I&apos;ve worked across startups, research labs, and agencies. I care about clean code, pixel-perfect UI, and on-time delivery.
              </p>
            </div>
          </motion.div>

          {/* Tech Stack Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Tech Stack</h3>
            <div className="grid grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group p-3 sm:p-4 rounded-xl border border-white/10 text-center cursor-pointer transition-all duration-300 hover:border-[#7C3AED]/50"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
                  }}
                >
                  <tech.icon
                    className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 transition-colors duration-300"
                    style={{ color: tech.color }}
                  />
                  <span className="text-xs sm:text-sm text-gray-400 group-hover:text-white transition-colors">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
