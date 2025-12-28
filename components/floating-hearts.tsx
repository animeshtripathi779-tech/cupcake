"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { useState, useEffect } from "react"

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Array<{ x: number; duration: number; delay: number; size: number }>>([])

  useEffect(() => {
    // Generate random values only on client side to avoid hydration mismatch
    setHearts(
      Array.from({ length: 15 }, () => ({
        x: Math.random() * 100,
        duration: 10 + Math.random() * 20,
        delay: Math.random() * 20,
        size: 24 + Math.random() * 20,
      }))
    )
  }, [])

  if (hearts.length === 0) return null

  return (
    <div className="fixed inset-0 pointer-events-none opacity-20">
      {hearts.map((heart, i) => (
        <motion.div
          key={i}
          initial={{ y: "110vh", x: `${heart.x}vw`, scale: 0.5 }}
          animate={{ y: "-10vh" }}
          transition={{
            duration: heart.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: heart.delay,
          }}
          className="absolute text-primary"
        >
          <Heart size={heart.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  )
}

