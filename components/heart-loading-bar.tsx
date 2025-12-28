"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { useState, useEffect } from "react"

interface HeartLoadingBarProps {
  duration?: number
  onComplete?: () => void
  showPercentage?: boolean
}

export function HeartLoadingBar({ 
  duration = 3000, 
  onComplete,
  showPercentage = true 
}: HeartLoadingBarProps) {
  const [progress, setProgress] = useState(0)
  const totalHearts = 20

  useEffect(() => {
    const startTime = Date.now()
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const newProgress = Math.min((elapsed / duration) * 100, 100)
      setProgress(newProgress)

      if (newProgress >= 100) {
        clearInterval(interval)
        if (onComplete) {
          setTimeout(() => onComplete(), 300)
        }
      }
    }, 16) // ~60fps

    return () => clearInterval(interval)
  }, [duration, onComplete])

  const filledHearts = Math.floor((progress / 100) * totalHearts)

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      {/* Loading Bar Container */}
      <div className="relative w-full h-12 bg-white/10 backdrop-blur-sm rounded-full border-2 border-white/20 overflow-hidden">
        {/* Background Hearts */}
        <div className="absolute inset-0 flex items-center justify-center gap-1 px-2">
          {[...Array(totalHearts)].map((_, i) => (
            <Heart
              key={i}
              size={16}
              className={`transition-all duration-300 ${
                i < filledHearts
                  ? "text-primary fill-primary scale-110"
                  : "text-white/20 fill-white/10"
              }`}
            />
          ))}
        </div>

        {/* Progress Fill */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-primary/30 via-primary/50 to-primary/30"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1, ease: "linear" }}
          style={{
            backdropFilter: "blur(4px)",
          }}
        />

        {/* Animated Glow Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{
            x: ["-100%", "200%"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            width: "50%",
          }}
        />
      </div>

      {/* Percentage Text */}
      {showPercentage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <motion.span
            key={Math.floor(progress)}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="text-2xl sm:text-3xl font-bold text-white"
            style={{
              textShadow: "0 0 20px rgba(255, 107, 53, 0.8)",
            }}
          >
            {Math.floor(progress)}%
          </motion.span>
        </motion.div>
      )}

      {/* Loading Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <motion.p
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-white/80 text-sm sm:text-base font-medium"
        >
          Preparing something special for you... 💖
        </motion.p>
      </motion.div>
    </div>
  )
}



