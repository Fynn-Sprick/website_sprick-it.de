"use client"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface SimpleAnimatedTextProps {
  text: string
  staggerChildren?: number
}

export function SimpleAnimatedText({ text, staggerChildren = 0.03 }: SimpleAnimatedTextProps) {
  const [shouldReduceMotion, setShouldReduceMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setShouldReduceMotion(mediaQuery.matches)

    const handleChange = () => setShouldReduceMotion(mediaQuery.matches)
    mediaQuery.addEventListener("change", handleChange)

    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  if (shouldReduceMotion) {
    return <span>{text}</span>
  }

  // Statt die Wörter in einzelne Buchstaben aufzuteilen, behalten wir die Wörter intakt
  const words = text.split(" ")

  return (
    <span className="inline-flex flex-wrap">
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: index * staggerChildren,
            duration: 0.3,
            ease: "easeOut",
          }}
          className="inline-block"
        >
          {word}
          {/* Füge ein Leerzeichen nach jedem Wort hinzu, außer nach dem letzten Wort */}
          {index < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </motion.span>
      ))}
    </span>
  )
}
