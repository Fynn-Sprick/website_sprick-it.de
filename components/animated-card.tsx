"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  id?: string
}

export function AnimatedCard({ children, className, id }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      id={id}
    >
      <Card className={cn("overflow-hidden", className)}>{children}</Card>
    </motion.div>
  )
}
