"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase, Calendar, MapPin } from "lucide-react"

const experiences = [
  {
    title: "React Native Developer",
    company: "Nextdot",
    location: "Remote",
    period: "Dec 2025 – Present",
    points: [
      "Building cross-platform apps using React Native",
      "Implementing pixel-perfect UI from Figma designs",
      "Integrating REST APIs with backend and AI teams",
      "Using Firebase, Cursor AI in daily workflow",
    ],
    current: true,
  },
  {
    title: "Full Stack & WordPress Developer",
    company: "Unileaf",
    location: "Remote",
    period: "Dec 2024 – Jul 2025",
    points: [
      "Built responsive interfaces using React.js and Tailwind",
      "Customized WordPress themes, Elementor, ACF, CPT",
      "Resolved plugin conflicts, SSL, hosting migrations",
    ],
    current: false,
  },
  {
    title: "Technical Intern",
    company: "NIT Jamshedpur",
    location: "Jamshedpur, India",
    period: "May–Jun 2024 & Jun–Aug 2025",
    points: [
      "Worked on automation scripts and encryption",
      "Developed MERN modules and internal tools",
      "Implemented secure data handling and API workflows",
    ],
    current: false,
  },
]

function ExperienceCard({ exp, index, isLeft }: { exp: typeof experiences[0]; index: number; isLeft: boolean }) {
  const cardRef = useRef(null)
  const isInView = useInView(cardRef, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: isLeft ? -100 : 100, z: -50 }}
      animate={isInView ? { opacity: 1, x: 0, z: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
      className="relative min-w-0"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        className="min-w-0 p-4 sm:p-6 rounded-2xl backdrop-blur-md border border-white/10 transition-all duration-300 hover:border-[#7C3AED]/50"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 10px 20px -5px rgba(124, 58, 237, 0.1)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* 3D depth shadow layers */}
        <div
          className="absolute inset-0 rounded-2xl -z-10"
          style={{
            background: "linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)",
            transform: "translateZ(-10px) translateY(5px)",
            filter: "blur(10px)",
          }}
        />

        {exp.current && (
          <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-[#7C3AED]/20 text-[#7C3AED] mb-3">
            Current
          </span>
        )}
        <h3 className="text-lg sm:text-xl font-bold text-white mb-1 break-words">{exp.title}</h3>
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-400 mb-4">
          <span className="flex items-center gap-1">
            <Briefcase className="w-4 h-4 text-[#7C3AED]" />
            {exp.company}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4 text-[#3B82F6]" />
            {exp.location}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4 text-gray-500" />
            {exp.period}
          </span>
        </div>
        <ul className="space-y-2 text-gray-300 leading-relaxed text-sm md:text-base">
          {exp.points.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
              <span className="break-words">{point}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  )
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Background gradient */}
      <div
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-[150px] opacity-20"
        style={{ background: "linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Work Experience</h2>
          <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#3B82F6] to-[#7C3AED]" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#7C3AED] via-[#3B82F6] to-transparent transform md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full transform -translate-x-1/2 md:-translate-x-1/2 z-10"
                style={{
                  background: exp.current
                    ? "linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)"
                    : "#1f1f1f",
                  border: "2px solid #7C3AED",
                  boxShadow: exp.current ? "0 0 20px rgba(124, 58, 237, 0.5)" : "none",
                }}
              />

              {/* Content card */}
              <div className={`flex-1 min-w-0 pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <ExperienceCard exp={exp} index={index} isLeft={index % 2 === 0} />
              </div>

              {/* Empty space for opposite side */}
              <div className="hidden md:block flex-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
