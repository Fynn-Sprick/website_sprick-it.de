"use client"

import type React from "react"

import { CardContent } from "@/components/ui/card"
import { AnimatedCard } from "@/components/animated-card"
import { AnimatedIcon } from "@/components/animated-icon"
import { motion } from "framer-motion"

interface StatCardProps {
  icon: React.ReactNode
  value: string
  label: string
}

export function StatCard({ icon, value, label }: StatCardProps) {
  return (
    <AnimatedCard>
      <CardContent className="pt-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="mb-2">
            <AnimatedIcon icon={icon} pulseEffect />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold"
          >
            {value}
          </motion.div>
          <p className="text-gray-500 dark:text-gray-400">{label}</p>
        </div>
      </CardContent>
    </AnimatedCard>
  )
}
