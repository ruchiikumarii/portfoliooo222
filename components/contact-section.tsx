"use client"

import { motion } from "framer-motion"
import { Mail, Linkedin, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-20 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Background gradients */}
      <div
        className="absolute bottom-0 left-1/2 w-[600px] h-[400px] rounded-full blur-[150px] opacity-20 transform -translate-x-1/2"
        style={{ background: "linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {"Let's"} <span className="text-[#7C3AED]">Connect</span>
          </h2>
          <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#7C3AED] to-[#3B82F6]" />
          <p className="mt-6 text-gray-400 max-w-xl mx-auto text-sm sm:text-base lg:text-lg">
            Have a project in mind? Let&apos;s build something great together.
          </p>
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/10 p-6 md:p-8 backdrop-blur-sm"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
          }}
        >
          <form className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-1">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-gray-400">Name*</label>
              <Input
                placeholder="Your name"
                className="min-h-11 border-white/15 bg-white/5 text-white placeholder:text-gray-400"
              />
            </div>
            <div className="md:col-span-1">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-gray-400">Work Email*</label>
              <Input
                type="email"
                placeholder="john@example.com"
                className="min-h-11 border-white/15 bg-white/5 text-white placeholder:text-gray-400"
              />
            </div>

            <div className="md:col-span-1">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-gray-400">Phone</label>
              <Input
                placeholder="+91 98765 43210"
                className="min-h-11 border-white/15 bg-white/5 text-white placeholder:text-gray-400"
              />
            </div>

            <div className="md:col-span-1">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-gray-400">Project Type*</label>
              <select
                className="h-11 w-full rounded-md border border-white/15 bg-white/5 px-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
                defaultValue=""
              >
                <option value="" disabled className="bg-[#111] text-gray-400">
                  Project Type*
                </option>
                <option value="website-development" className="bg-[#111]">Website Development</option>
                <option value="mobile-app-rn" className="bg-[#111]">Mobile App (React Native)</option>
                <option value="wordpress-website" className="bg-[#111]">WordPress Website</option>
                <option value="fullstack-web-app" className="bg-[#111]">Full Stack Web App</option>
                <option value="ecommerce-store" className="bg-[#111]">E-Commerce Store</option>
                <option value="other" className="bg-[#111]">Other</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-gray-400">Budget*</label>
              <select
                className="h-11 w-full rounded-md border border-white/15 bg-white/5 px-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
                defaultValue=""
              >
                <option value="" disabled className="bg-[#111] text-gray-400">
                  Budget*
                </option>
                <option value="9999" className="bg-[#111]">₹9,999 — Starter</option>
                <option value="19999" className="bg-[#111]">₹19,999 — Growth</option>
                <option value="29999" className="bg-[#111]">₹29,999 — Premium</option>
                <option value="custom" className="bg-[#111]">Custom Budget</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-gray-400">Brief Requirement*</label>
              <Textarea
                placeholder="Tell me about your project..."
                className="min-h-[120px] border-white/15 bg-white/5 text-white placeholder:text-gray-400"
              />
            </div>

            <div className="md:col-span-2 text-left">
              <Button
                size="lg"
                className="group w-full min-h-11 rounded-full px-8 py-6 text-base font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(124,58,237,0.4)]"
                style={{ background: "linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)" }}
              >
                Send Message →
              </Button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="mt-24 pt-8 border-t border-white/10"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <p className="text-gray-400 text-sm">Designed & Built by Ruchi © 2026</p>
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com/in/ruchi-kumari"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 p-2 text-gray-400 transition-all duration-300 hover:scale-110 hover:text-[#14B8A6] hover:border-[#14B8A6]/60 hover:shadow-[0_0_20px_rgba(20,184,166,0.35)]"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/web.by.ruchi?igsh=dGk4MWwydGxtZ3Ey"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 p-2 text-gray-400 transition-all duration-300 hover:scale-110 hover:text-[#7C3AED] hover:border-[#7C3AED]/60 hover:shadow-[0_0_20px_rgba(124,58,237,0.35)]"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="mailto:ruchikumari5286@gmail.com"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 p-2 text-gray-400 transition-all duration-300 hover:scale-110 hover:text-[#14B8A6] hover:border-[#14B8A6]/60 hover:shadow-[0_0_20px_rgba(20,184,166,0.35)]"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
