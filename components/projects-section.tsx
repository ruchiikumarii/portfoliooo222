"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ExternalLink, FileText, ShoppingCart, Globe } from "lucide-react"

const projects = [
  {
    title: "NextDoc",
    description: "Official product website for NextDoc. Built with React.js and Tailwind CSS with full API integration and responsive design.",
    tags: ["React.js", "Tailwind CSS", "REST API"],
    icon: FileText,
    gradient: "from-[#7C3AED] to-[#3B82F6]",
    link: "https://nextdoc.in/",
    hasLiveDemo: true,
  },
  {
    title: "Nextdot",
    description: "Official website for Nextdot — an AI company. Built with React.js and Tailwind CSS with smooth animations and responsive design.",
    tags: ["React.js", "Tailwind CSS", "Next.js"],
    icon: Globe,
    gradient: "from-[#EC4899] to-[#7C3AED]",
    link: "https://nextdot.co.in/",
    hasLiveDemo: true,
  },
  {
    title: "MERN E-Commerce",
    description: "Full-stack e-commerce platform with JWT authentication, cart, orders, and REST APIs. Built with complete MERN stack.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    icon: ShoppingCart,
    gradient: "from-[#3B82F6] to-[#06B6D4]",
    link: "https://fresh-kart-seven.vercel.app",
    hasLiveDemo: true,
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)")
    const updateViewport = () => setIsDesktop(mediaQuery.matches)

    updateViewport()
    mediaQuery.addEventListener("change", updateViewport)

    return () => {
      mediaQuery.removeEventListener("change", updateViewport)
    }
  }, [])

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"])

  const shineX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"])
  const shineY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || !cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    if (!isDesktop) return
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      viewport={{ once: true }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isDesktop ? rotateX : "0deg",
          rotateY: isDesktop ? rotateY : "0deg",
          transformStyle: "preserve-3d",
        }}
        className="relative group rounded-2xl p-4 sm:p-6 cursor-pointer transition-colors duration-300 border border-white/10 hover:border-[#7C3AED]/50"
      >
        {/* Card background */}
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
          }}
        />

        {/* Glossy shine effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none overflow-hidden"
          style={{
            background: `radial-gradient(circle at var(--shine-x, 50%) var(--shine-y, 50%), rgba(255,255,255,0.15) 0%, transparent 50%)`,
          }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              background: useTransform(
                [shineX, shineY],
                ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.15) 0%, transparent 50%)`
              ),
            }}
          />
        </motion.div>

        {/* Glow effect on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(124, 58, 237, 0.15), transparent 70%)`,
          }}
        />

        {/* Content with 3D depth */}
        <motion.div
          style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}
          className="relative z-10"
        >
          {/* Icon */}
          <div className={`inline-flex p-3 rounded-xl mb-4 bg-gradient-to-br ${project.gradient}`}>
            <project.icon className="w-6 h-6 text-white" />
          </div>

          {/* Title */}
          <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 text-sm mb-4 leading-relaxed break-words">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-[11px] sm:text-xs rounded-md bg-white/5 text-gray-300 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-3">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-1 rounded-full border border-[#7C3AED]/30 px-3 text-xs sm:text-sm text-[#7C3AED] hover:text-[#a78bfa] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Background gradient */}
      <div
        className="absolute bottom-0 right-0 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] lg:w-[600px] lg:h-[600px] rounded-full blur-[140px] opacity-20"
        style={{ background: "linear-gradient(135deg, #3B82F6 0%, #7C3AED 100%)" }}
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
            Featured <span className="text-[#7C3AED]">Projects</span>
          </h2>
          <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#7C3AED] to-[#3B82F6]" />
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Real projects. Real results.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 justify-items-center">
          {projects.map((project, index) => (
            <div key={project.title} className="w-full max-w-md lg:max-w-none">
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
