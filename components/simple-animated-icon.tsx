"use client"

import type React from "react"
import { motion } from "framer-motion"

interface SimpleAnimatedIconProps {
  icon: React.ReactNode
  pulseEffect?: boolean
}

export function SimpleAnimatedIcon({ icon, pulseEffect = false }: SimpleAnimatedIconProps) {
  return pulseEffect ? (
    <motion.div
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "loop" }}
    >
      {icon}
    </motion.div>
  ) : (
    <motion.div whileHover={{ rotate: 15 }} transition={{ duration: 0.2 }}>
      {icon}
    </motion.div>
  )
}
