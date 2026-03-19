"use client"

import { motion } from "framer-motion"
import { useOfferTimer } from "@/hooks/use-offer-timer"

type OfferTimerProps = {
  compact?: boolean
}

export default function OfferTimer({ compact = false }: OfferTimerProps) {
  const { isReady, isOfferActive, minutes, seconds } = useOfferTimer()

  if (!isReady || !isOfferActive) {
    return null
  }

  if (compact) {
    return (
      <motion.a
        href="#services"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="inline-flex min-h-8 items-center gap-1 rounded-full border border-[#7C3AED]/45 bg-black/55 px-2 py-1 text-[10px] sm:text-[11px] font-medium text-white backdrop-blur-sm"
        style={{ boxShadow: "0 0 18px rgba(124,58,237,0.3), 0 0 14px rgba(239,68,68,0.16)" }}
      >
        <span className="text-[10px]">⚡</span>
        <span className="font-semibold text-[#5eead4]">
          {minutes}:{seconds}
        </span>
      </motion.a>
    )
  }

  return (
    <motion.a
      href="#services"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#7C3AED]/45 bg-black/50 px-4 py-1.5 text-sm text-white backdrop-blur-md"
      style={{ boxShadow: "0 0 20px rgba(124,58,237,0.34), 0 0 16px rgba(239,68,68,0.18)" }}
    >
      <span className="relative inline-flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ef4444] opacity-70" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
      </span>
      <span>
        ⚡ Offer ends in <span className="font-bold text-[#5eead4]">{minutes}:{seconds}</span>
      </span>
    </motion.a>
  )
}
