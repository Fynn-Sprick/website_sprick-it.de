"use client"

import type React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { forwardRef } from "react"

interface SimpleAnimatedButtonProps extends React.ComponentPropsWithoutRef<typeof Button> {
  icon?: React.ReactNode
}

export const SimpleAnimatedButton = forwardRef<HTMLButtonElement, SimpleAnimatedButtonProps>(
  ({ children, icon, asChild, ...props }, ref) => {
    // Wenn asChild true ist, können wir kein Icon hinzufügen
    if (asChild && icon) {
      console.warn("SimpleAnimatedButton: Cannot use icon with asChild prop. Ignoring icon.")
    }

    return (
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button ref={ref} {...props} asChild={asChild}>
          {asChild ? (
            children
          ) : (
            <>
              {children}
              {icon && <span className="ml-2">{icon}</span>}
            </>
          )}
        </Button>
      </motion.div>
    )
  },
)

SimpleAnimatedButton.displayName = "SimpleAnimatedButton"
