"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Heart } from "lucide-react"

interface EnvelopeLetterProps {
  letterContent: string
  onOpenComplete?: () => void
}

export function EnvelopeLetter({ letterContent, onOpenComplete }: EnvelopeLetterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isUnfolding, setIsUnfolding] = useState(false)

  const handleOpen = () => {
    setIsOpen(true)
    setTimeout(() => {
      setIsUnfolding(true)
      if (onOpenComplete) {
        setTimeout(() => onOpenComplete(), 500)
      }
    }, 800)
  }

  return (
    <div className="relative w-full max-w-2xl mx-auto h-[600px] sm:h-[700px]" style={{ perspective: "1000px" }}>
      <AnimatePresence>
        {!isOpen ? (
          // Envelope Closed
          <motion.div
            key="envelope"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0, rotateY: -180 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-full h-full cursor-pointer"
            onClick={handleOpen}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Envelope Back */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg shadow-2xl border-2 border-amber-200"
              style={{ transform: "translateZ(-10px)" }}
            >
              {/* Envelope Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 left-4 w-16 h-16 border-2 border-amber-300 rounded"></div>
                <div className="absolute top-4 right-4 w-12 h-12 border-2 border-amber-300 rounded-full"></div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-20 h-20 border-2 border-amber-300"></div>
              </div>
            </motion.div>

            {/* Envelope Flap */}
            <motion.div
              className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-br from-amber-100 to-amber-200 rounded-t-lg border-2 border-amber-300 border-b-0 origin-top"
              style={{ transform: "translateZ(10px)" }}
              animate={{ rotateX: isOpen ? -180 : 0 }}
              transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[100px] border-r-[100px] border-t-[60px] border-l-transparent border-r-transparent border-t-amber-300"></div>
              <div className="absolute top-4 left-1/2 -translate-x-1/2">
                <Heart className="text-amber-600" size={40} fill="currentColor" />
              </div>
            </motion.div>

            {/* Tap to Open Hint */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, repeat: Infinity, repeatType: "reverse", duration: 2.5, ease: [0.4, 0, 0.2, 1] }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center z-20"
            >
              <p className="text-amber-800 font-semibold text-lg">Tap to Open ✉️</p>
            </motion.div>
          </motion.div>
        ) : (
          // Letter Unfolding
          <motion.div
            key="letter"
            initial={{ rotateY: 180, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-full h-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Letter Paper */}
            <motion.div
              initial={{ scale: 0.9, rotateX: -90 }}
              animate={{ 
                scale: isUnfolding ? 1 : 0.9,
                rotateX: isUnfolding ? 0 : -90
              }}
              transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0 bg-white rounded-lg shadow-2xl p-6 sm:p-8 md:p-12 overflow-y-auto"
              style={{ 
                boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                transformStyle: "preserve-3d"
              }}
            >
              {/* Letter Lines */}
              <div className="absolute top-16 left-8 right-8 h-px bg-gray-200"></div>
              <div className="absolute top-24 left-8 right-8 h-px bg-gray-200"></div>
              
              {/* Letter Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isUnfolding ? 1 : 0, y: isUnfolding ? 0 : 20 }}
                transition={{ delay: 0.4, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className="relative z-10 mt-8"
              >
                <div className="text-foreground leading-relaxed whitespace-pre-line font-serif text-base sm:text-lg md:text-xl">
                  {letterContent}
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: isUnfolding ? 1 : 0, scale: isUnfolding ? 1 : 0 }}
                transition={{ delay: 0.6, duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
                className="absolute bottom-8 right-8"
              >
                <Heart className="text-primary" size={32} fill="currentColor" />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

