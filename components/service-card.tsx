"use client"

import type React from "react"
import { ArrowRight } from "lucide-react"

import { CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AnimatedCard } from "@/components/animated-card"
import { motion } from "framer-motion"

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
  onMoreInfo: () => void
  id?: string
}

export function ServiceCard({ icon, title, description, onMoreInfo, id }: ServiceCardProps) {
  return (
    <AnimatedCard className="flex flex-col h-full" id={id}>
      <CardHeader>
        <div className="mb-2">{icon}</div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto pt-2">
        <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
          <Button variant="ghost" className="p-0 h-auto font-medium" onClick={onMoreInfo}>
            <span className="flex items-center gap-1 text-primary">
              Mehr erfahren <ArrowRight className="h-4 w-4 ml-1" />
            </span>
          </Button>
        </motion.div>
      </CardFooter>
    </AnimatedCard>
  )
}
