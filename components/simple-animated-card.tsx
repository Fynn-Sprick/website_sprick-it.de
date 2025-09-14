"use client"

import type React from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

interface SimpleAnimatedCardProps extends React.ComponentPropsWithoutRef<typeof Card> {
  children: React.ReactNode
}

export function SimpleAnimatedCard({ children, className, ...props }: SimpleAnimatedCardProps) {
  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
      <Card className={className} {...props}>
        {children}
      </Card>
    </motion.div>
  )
}
