"use client"

// Interactive 3D hero with CSS-only isometric network (no external deps)
import { useEffect, useState, useRef, type MouseEvent as ReactMouseEvent } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

// Pre-computed deterministic particle positions
const PARTICLES = [
  { id: 0, left: 5, top: 12, size: 2 }, { id: 1, left: 15, top: 28, size: 3 }, { id: 2, left: 25, top: 8, size: 2 },
  { id: 3, left: 35, top: 45, size: 4 }, { id: 4, left: 45, top: 22, size: 2 }, { id: 5, left: 55, top: 68, size: 3 },
  { id: 6, left: 65, top: 35, size: 2 }, { id: 7, left: 75, top: 82, size: 4 }, { id: 8, left: 85, top: 15, size: 2 },
  { id: 9, left: 95, top: 55, size: 3 }, { id: 10, left: 10, top: 72, size: 2 }, { id: 11, left: 20, top: 38, size: 3 },
  { id: 12, left: 30, top: 88, size: 2 }, { id: 13, left: 40, top: 5, size: 4 }, { id: 14, left: 50, top: 62, size: 2 },
  { id: 15, left: 60, top: 25, size: 3 }, { id: 16, left: 70, top: 78, size: 2 }, { id: 17, left: 80, top: 42, size: 4 },
  { id: 18, left: 90, top: 18, size: 2 }, { id: 19, left: 8, top: 92, size: 3 }, { id: 20, left: 18, top: 48, size: 2 },
  { id: 21, left: 28, top: 65, size: 3 }, { id: 22, left: 38, top: 32, size: 2 }, { id: 23, left: 48, top: 85, size: 4 },
  { id: 24, left: 58, top: 10, size: 2 }, { id: 25, left: 68, top: 58, size: 3 }, { id: 26, left: 78, top: 28, size: 2 },
  { id: 27, left: 88, top: 75, size: 4 }, { id: 28, left: 3, top: 42, size: 2 }, { id: 29, left: 13, top: 95, size: 3 },
]

function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {PARTICLES.map((particle, i) => (
        <div
          key={particle.id}
          className="absolute rounded-full animate-float"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: i % 3 === 0 ? "rgba(6, 182, 212, 0.6)" : i % 3 === 1 ? "rgba(59, 130, 246, 0.4)" : "rgba(6, 182, 212, 0.3)",
            boxShadow: i % 3 === 0 ? "0 0 10px rgba(6, 182, 212, 0.8)" : "none",
            animationDelay: `${(i * 0.2) % 6}s`,
            animationDuration: `${4 + (i % 5)}s`,
          }}
        />
      ))}
    </div>
  )
}

// Cursor Trail Effect component
function CursorTrailEffect() {
  const [trails, setTrails] = useState<{ id: number; x: number; y: number }[]>([])
  const trailIdRef = useRef(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const newTrail = {
        id: trailIdRef.current++,
        x: e.clientX,
        y: e.clientY,
      }

      setTrails((prev) => [...prev.slice(-30), newTrail])

      // Auto remove old trails
      setTimeout(() => {
        setTrails((prev) => prev.filter((t) => t.id !== newTrail.id))
      }, 1000)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <>
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="fixed pointer-events-none"
          style={{
            left: trail.x,
            top: trail.y,
            transform: "translate(-50%, -50%)",
            animation: `trailFade 1s ease-out forwards`,
            animationDelay: `0s`,
          }}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{
              background: `radial-gradient(circle, rgba(6, 182, 212, ${0.8 - index * 0.03}) 0%, transparent 70%)`,
              boxShadow: `0 0 20px rgba(6, 182, 212, ${0.6 - index * 0.02})`,
            }}
          />
        </div>
      ))}

      <style jsx>{`
        @keyframes trailFade {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
          }
        }
      `}</style>
    </>
  )
}

function GlowingCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => setIsVisible(false)

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <div
      className="fixed pointer-events-none z-50 transition-opacity duration-300"
      style={{
        opacity: isVisible ? 1 : 0,
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div
        className="w-[250px] h-[250px] rounded-full blur-[100px] opacity-25"
        style={{
          background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
        }}
      />
    </div>
  )
}

export default function HeroSection() {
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

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 20, mass: 0.45 })
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 20, mass: 0.45 })

  const heroRotateX = useTransform(smoothX, (v) => v * 0.38)
  const heroRotateY = useTransform(smoothY, (v) => v * 0.38)

  const ambientOneRotateX = useTransform(smoothX, (v) => v * 0.35)
  const ambientOneRotateY = useTransform(smoothY, (v) => v * 0.35)

  const ambientTwoRotateX = useTransform(smoothX, (v) => v * -0.25)
  const ambientTwoRotateY = useTransform(smoothY, (v) => v * -0.25)

  const ringRotateX = useTransform(smoothX, (v) => v * 0.45)
  const ringRotateY = useTransform(smoothY, (v) => v * 0.45)

  const handlePointerMove = (event: ReactMouseEvent<HTMLElement>) => {
    if (!isDesktop) {
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    const rotateX = (0.5 - y) * 10
    const rotateY = (x - 0.5) * 14

    pointerX.set(rotateX)
    pointerY.set(rotateY)
  }

  const handlePointerLeave = () => {
    if (!isDesktop) {
      return
    }

    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 md:py-24 overflow-hidden perspective-1000"
      style={{ backgroundColor: "#0a0a0a" }}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      {/* Cursor Trail Effect */}
      {isDesktop ? <CursorTrailEffect /> : null}
      
      {/* Floating particles */}
      <FloatingParticles />
      
      {/* Cursor glow */}
      {isDesktop ? <GlowingCursor /> : null}

      {/* Noise texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* 3D ambient layers */}
      <motion.div
        className="absolute -top-20 -left-16 w-[220px] h-[220px] md:-top-28 md:-left-24 md:w-[420px] md:h-[420px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.24) 0%, rgba(6,182,212,0) 72%)",
          transformStyle: "preserve-3d",
          translateZ: 80,
          rotateX: ambientOneRotateX,
          rotateY: ambientOneRotateY,
        }}
        animate={{ y: [0, -24, 0], x: [0, 16, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute -bottom-20 -right-16 w-[260px] h-[260px] md:-bottom-36 md:-right-24 md:w-[520px] md:h-[520px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(59,130,246,0.22) 0%, rgba(59,130,246,0) 75%)",
          transformStyle: "preserve-3d",
          translateZ: 30,
          rotateX: ambientTwoRotateX,
          rotateY: ambientTwoRotateY,
        }}
        animate={{ y: [0, 30, 0], x: [0, -24, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-[14%] right-[10%] w-56 h-56 border border-cyan-400/25 rounded-full pointer-events-none hidden md:block"
        style={{
          transformStyle: "preserve-3d",
          translateZ: 110,
          rotateX: ringRotateX,
          rotateY: ringRotateY,
          boxShadow: "0 0 40px rgba(6, 182, 212, 0.22)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-6 border border-cyan-300/20 rounded-full" />
        <div className="absolute inset-12 border border-blue-400/20 rounded-full" />
      </motion.div>

      {/* Main content */}
      <motion.div
        className="relative z-10 w-full px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        style={{
          transformStyle: "preserve-3d",
          rotateX: heroRotateX,
          rotateY: heroRotateY,
        }}
      >
        <motion.div
          className="absolute -top-12 left-8 md:left-20 z-20 hidden sm:flex items-center gap-2 rounded-full border border-green-400/30 bg-black/45 backdrop-blur-md px-4 py-2 text-[11px] tracking-[0.15em] uppercase text-green-300"
          style={{ transform: "translateZ(130px)" }}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for freelance projects
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-16">
          {/* Left side */}
          <div className="flex-1 text-center lg:text-left" style={{ transform: "translateZ(60px)" }}>
            <motion.h1
              className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight leading-[0.95] mb-6 animate-fade-in-up"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <span
                className="block text-white"
                style={{
                  textShadow: "0 12px 50px rgba(6,182,212,0.35), 0 2px 10px rgba(0,0,0,0.5)",
                }}
              >
                Ruchi Kumari
              </span>
              <span
                className="block italic font-light text-xl lg:text-3xl text-white/80 mt-2"
                style={{
                  textShadow: "0 6px 24px rgba(6,182,212,0.4), 0 0 1px rgba(255,255,255,0.35)",
                }}
              >
                I build. You shine.
              </span>
            </motion.h1>

            <motion.div
              className="flex flex-wrap justify-center lg:justify-start items-center gap-x-3 gap-y-2 text-xs sm:text-sm tracking-[0.16em] sm:tracking-[0.2em] uppercase animate-fade-in-up text-[#8a8a8a]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              style={{ animationDelay: "0.2s" }}
            >
              <span>REACT</span>
              <span className="text-[#06b6d4]">\</span>
              <span>MERN</span>
              <span className="text-[#06b6d4]">\</span>
              <span>REACT NATIVE</span>
              <span className="text-[#06b6d4]">\</span>
              <span>WORDPRESS</span>
            </motion.div>

            <div className="mt-6 flex flex-col gap-3 md:hidden">
              <Button
                size="lg"
                variant="outline"
                className="w-full min-h-11 px-6 py-5 text-sm font-medium rounded-full border border-[#505050] text-[#e5e5e5] transition-all duration-300 hover:bg-white/5 bg-transparent"
              >
                {"Let's Connect"}
              </Button>
              <Button
                size="lg"
                className="w-full min-h-11 px-6 py-5 text-sm font-medium rounded-full transition-all duration-300 flex items-center justify-center gap-2 bg-transparent border border-[#06b6d4] text-[#e5e5e5]"
              >
                See My Work
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#06b6d4]">
                  <Plus className="w-4 h-4 text-black" />
                </span>
              </Button>
            </div>
          </div>

          {/* Right side */}
          <motion.div
            className="hidden md:block w-full md:max-w-md lg:max-w-md lg:self-center animate-fade-in-up rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-5 md:p-6 lg:p-7 text-left"
            style={{
              animationDelay: "0.3s",
              transform: "translateZ(100px)",
              boxShadow: "0 24px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.07)",
            }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.34 }}
            whileHover={{ y: -6, scale: 1.01 }}
          >
            <div className="mb-4 flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-cyan-300/80">
              <span className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse" />
              FULL STACK + REACT NATIVE
            </div>

            <p className="text-base md:text-lg mb-6 leading-relaxed text-[#a3a3a3]">
              Building production-ready web and mobile apps using React, MERN stack, and React Native. From Figma designs to deployed products.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <motion.div whileHover={{ y: -3, scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="group relative overflow-hidden w-full sm:w-auto min-h-11 px-6 py-5 text-sm font-medium rounded-full border border-[#505050] text-[#e5e5e5] transition-all duration-300 hover:bg-white/5 bg-transparent"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.22),transparent)] group-hover:animate-button-sheen" />
                  <span className="relative z-10">{"Let's Connect"}</span>
                </Button>
              </motion.div>

              <motion.div whileHover={{ y: -4, scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button
                  size="lg"
                  className="group relative overflow-hidden w-full sm:w-auto min-h-11 px-6 py-5 text-sm font-medium rounded-full transition-all duration-300 flex items-center justify-center gap-2 bg-transparent border border-[#06b6d4] text-[#e5e5e5] shadow-[0_0_0_0_rgba(6,182,212,0.35)] hover:shadow-[0_0_30px_0_rgba(6,182,212,0.32)]"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-[linear-gradient(100deg,transparent,rgba(6,182,212,0.32),transparent)] group-hover:animate-button-sheen" />
                  <span className="relative z-10">See My Work</span>
                  <span className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-[#06b6d4] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <Plus className="w-4 h-4 text-black" />
                  </span>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #0a0a0a 0%, transparent 100%)",
        }}
      />
    </section>
  )
}
