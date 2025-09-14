"use client"

import React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

interface AnimatedButtonProps extends React.ComponentProps<typeof Button> {
  icon?: React.ReactNode
  iconPosition?: "left" | "right"
}

export function AnimatedButton({ children, icon, iconPosition = "right", ...props }: AnimatedButtonProps) {
  const [shouldReduceMotion, setShouldReduceMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setShouldReduceMotion(mediaQuery.matches)

    const handleChange = () => setShouldReduceMotion(mediaQuery.matches)
    mediaQuery.addEventListener("change", handleChange)

    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  const iconVariants = {
    hover: {
      x: iconPosition === "right" ? 5 : -5,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
  }

  // Wenn asChild verwendet wird, müssen wir das Kind-Element modifizieren
  if (props.asChild) {
    // Klonen des einzelnen Kindes und Hinzufügen der Icons
    const child = React.Children.only(children) as React.ReactElement

    return (
      <motion.div whileHover="hover" whileTap={{ scale: shouldReduceMotion ? 1 : 0.98 }} className="inline-block">
        <Button {...props}>
          {React.cloneElement(
            child,
            {},
            <>
              {iconPosition === "left" && icon && (
                <motion.span className="mr-2" variants={shouldReduceMotion ? {} : iconVariants}>
                  {icon}
                </motion.span>
              )}
              {child.props.children}
              {iconPosition === "right" && icon && (
                <motion.span className="ml-2" variants={shouldReduceMotion ? {} : iconVariants}>
                  {icon}
                </motion.span>
              )}
            </>,
          )}
        </Button>
      </motion.div>
    )
  }

  // Standardverhalten ohne asChild
  return (
    <motion.div whileHover="hover" whileTap={{ scale: shouldReduceMotion ? 1 : 0.98 }} className="inline-block">
      <Button {...props}>
        {iconPosition === "left" && icon && (
          <motion.span className="mr-2" variants={shouldReduceMotion ? {} : iconVariants}>
            {icon}
          </motion.span>
        )}
        {children}
        {iconPosition === "right" && icon && (
          <motion.span className="ml-2" variants={shouldReduceMotion ? {} : iconVariants}>
            {icon}
          </motion.span>
        )}
      </Button>
    </motion.div>
  )
}
