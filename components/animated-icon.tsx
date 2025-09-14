"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface AnimatedIconProps {
  icon: React.ReactNode
  className?: string
  hoverEffect?: boolean
  pulseEffect?: boolean
}

export function AnimatedIcon({ icon, className = "", hoverEffect = true, pulseEffect = false }: AnimatedIconProps) {
  const [shouldReduceMotion, setShouldReduceMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setShouldReduceMotion(mediaQuery.matches)

    const handleChange = () => setShouldReduceMotion(mediaQuery.matches)
    mediaQuery.addEventListener("change", handleChange)

    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  return (
    <motion.div
      className={className}
      whileHover={
        hoverEffect && !shouldReduceMotion
          ? {
              rotate: 5,
              scale: 1.1,
              transition: { duration: 0.2 },
            }
          : {}
      }
      animate={
        pulseEffect && !shouldReduceMotion
          ? {
              scale: [1, 1.05, 1],
              transition: {
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              },
            }
          : {}
      }
    >
      {icon}
    </motion.div>
  )
}
