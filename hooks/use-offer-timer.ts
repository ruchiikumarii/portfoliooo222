"use client"

import { useEffect, useState } from "react"
import { OFFER_DURATION_MS, OFFER_LOCAL_STORAGE_KEY, OFFER_RESET_MS } from "@/lib/offer-pricing"

const OFFER_DURATION_SECONDS = Math.floor(OFFER_DURATION_MS / 1000)

function resolveOfferStartTime(now: number): number {
  const rawStart = window.localStorage.getItem(OFFER_LOCAL_STORAGE_KEY)
  const parsedStart = rawStart ? Number(rawStart) : Number.NaN

  if (!Number.isFinite(parsedStart)) {
    window.localStorage.setItem(OFFER_LOCAL_STORAGE_KEY, String(now))
    return now
  }

  const elapsed = now - parsedStart
  if (elapsed < 0 || elapsed >= OFFER_RESET_MS) {
    window.localStorage.setItem(OFFER_LOCAL_STORAGE_KEY, String(now))
    return now
  }

  return parsedStart
}

export function useOfferTimer() {
  const [timerState, setTimerState] = useState(() => ({
    isReady: false,
    isOfferActive: false,
    remainingSeconds: OFFER_DURATION_SECONDS,
    minutes: "15",
    seconds: "00",
  }))

  useEffect(() => {
    const updateTimer = () => {
      const currentTime = Date.now()
      const startTime = resolveOfferStartTime(currentTime)
      const elapsedMs = currentTime - startTime

      // remaining = 15*60 - floor((Date.now() - savedTime) / 1000)
      const remainingSeconds = OFFER_DURATION_SECONDS - Math.floor(elapsedMs / 1000)
      const isOfferActive = remainingSeconds > 0
      const safeSeconds = isOfferActive ? remainingSeconds : 0

      const minutes = String(Math.floor(safeSeconds / 60)).padStart(2, "0")
      const seconds = String(safeSeconds % 60).padStart(2, "0")

      setTimerState({
        isReady: true,
        isOfferActive,
        remainingSeconds: safeSeconds,
        minutes,
        seconds,
      })
    }

    updateTimer()

    const intervalId = window.setInterval(() => {
      updateTimer()
    }, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  return timerState
}
