"use client"

import { motion } from "framer-motion"
import { Code2, Database, Wrench, Layers, Server, Terminal } from "lucide-react"

const skillCategories = [
  {
    title: "Frontend",
    icon: Layers,
    color: "#7C3AED",
    skills: [
      { name: "React.js", level: "Expert" },
      { name: "Next.js", level: "Advanced" },
      { name: "React Native", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "JavaScript", level: "Expert" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    color: "#3B82F6",
    skills: [
      { name: "Node.js", level: "Advanced" },
      { name: "Express.js", level: "Advanced" },
      { name: "MongoDB", level: "Advanced" },
      { name: "MySQL", level: "Intermediate" },
      { name: "REST APIs", level: "Expert" },
      { name: "Firebase", level: "Intermediate" },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "#10B981",
    skills: [
      { name: "Git", level: "Advanced" },
      { name: "VS Code", level: "Expert" },
      { name: "Figma", level: "Intermediate" },
      { name: "WordPress", level: "Advanced" },
      { name: "Vercel", level: "Advanced" },
      { name: "AWS Basics", level: "Beginner" },
    ],
  },
]

function FlipCard({ skill, index, color }: { skill: { name: string; level: string }; index: number; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group perspective-1000"
    >
      <div
        className="relative w-full h-24 transition-transform duration-500"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front face */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-xl border border-white/10 backface-hidden md:group-hover:[transform:rotateY(180deg)] group-active:[transform:rotateY(180deg)] transition-transform duration-500"
          style={{
            background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
            backfaceVisibility: "hidden",
          }}
        >
          <div className="text-center">
            <Code2 className="w-5 h-5 mx-auto mb-2" style={{ color }} />
            <span className="text-sm font-medium text-white">{skill.name}</span>
          </div>
        </div>

        {/* Back face */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-xl border border-white/10 [transform:rotateY(180deg)] backface-hidden md:group-hover:[transform:rotateY(0deg)] group-active:[transform:rotateY(0deg)] transition-transform duration-500"
          style={{
            background: `linear-gradient(135deg, ${color}30 0%, ${color}10 100%)`,
            backfaceVisibility: "hidden",
          }}
        >
          <div className="text-center">
            <span className="text-xs text-gray-400 uppercase tracking-wider">Proficiency</span>
            <p className="text-lg font-bold text-white mt-1">{skill.level}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Background gradient */}
      <div
        className="absolute top-1/2 left-1/2 w-[360px] h-[360px] sm:w-[600px] sm:h-[600px] lg:w-[800px] lg:h-[800px] rounded-full blur-[200px] opacity-10 transform -translate-x-1/2 -translate-y-1/2"
        style={{ background: "linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)" }}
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
            Skills & <span className="text-[#3B82F6]">Technologies</span>
          </h2>
          <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#3B82F6] to-[#7C3AED]" />
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Hover over the cards to see proficiency levels
          </p>
        </motion.div>

        {/* Skill categories with 3D flip cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              viewport={{ once: true }}
              className="p-4 sm:p-6 rounded-2xl border border-white/10"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="p-2 rounded-lg"
                  style={{ background: `${category.color}20` }}
                >
                  <category.icon className="w-5 h-5" style={{ color: category.color }} />
                </div>
                <h3 className="text-lg font-bold text-white">{category.title}</h3>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <FlipCard
                    key={skill.name}
                    skill={skill}
                    index={skillIndex}
                    color={category.color}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
