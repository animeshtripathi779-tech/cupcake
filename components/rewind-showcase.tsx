"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Heart, Sparkles, ArrowRight, Calendar, Image, BookOpen, Star } from "lucide-react"
import { useEffect, useState } from "react"

interface RewindShowcaseProps {
  isOpen: boolean
  onClose: () => void
}

export function RewindShowcase({ isOpen, onClose }: RewindShowcaseProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "The Beginning",
      subtitle: "December 28, 2024",
      content: "The first time we met. A simple moment that would change everything.",
      icon: Calendar,
      color: "oklch(0.45 0.18 330)",
    },
    {
      title: "Our Journey",
      subtitle: "12 Months Together",
      content: "From January to December, every month brought us closer. 2 hours feel like 2 minutes.",
      icon: Heart,
      color: "oklch(0.45 0.18 25)",
    },
    {
      title: "Our Memories",
      subtitle: "900+ Photos",
      content: "Countless songs 🎧, countless plates of food 🍜, and countless laughs. Memories I didn't even know I needed.",
      icon: Image,
      color: "oklch(0.45 0.18 280)",
    },
    {
      title: "Why I Love You",
      subtitle: "A Million Reasons",
      content: "You're my Cupcake 🧁, my Sugarplum 🍬, Mi Favourito 🌻. You came completely out of syllabus and became everything.",
      icon: Star,
      color: "oklch(0.45 0.18 30)",
    },
    {
      title: "My Letter to You",
      subtitle: "With All My Love",
      content: "You are everything 💖… My Literario Girl 🌻❣️. Thank you for making my normal days extraordinary.",
      icon: BookOpen,
      color: "oklch(0.45 0.18 340)",
    },
    {
      title: "Then, Now, Forever",
      subtitle: "One Year Together",
      content: "From Literario to now, from ECES to forever. Always Us. My Literario Girl 🌻",
      icon: Sparkles,
      color: "oklch(0.45 0.18 350)",
    },
  ]

  useEffect(() => {
    if (!isOpen) {
      setCurrentSlide(0)
      return
    }

    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        if (prev >= slides.length - 1) {
          clearInterval(interval)
          setTimeout(() => {
            onClose()
          }, 2000)
          return prev
        }
        return prev + 1
      })
    }, 2500) // Change slide every 2.5 seconds

    return () => clearInterval(interval)
  }, [isOpen, slides.length, onClose])

  if (!isOpen) return null

  const current = slides[currentSlide]
  const Icon = current.icon

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, rotateY: -180, opacity: 0 }}
            animate={{ scale: 1, rotateY: 0, opacity: 1 }}
            exit={{ scale: 0.8, rotateY: 180, opacity: 0 }}
            transition={{ type: "spring", stiffness: 150, damping: 20, mass: 0.8 }}
            className="max-w-2xl w-full bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 relative overflow-hidden mx-4"
            onClick={(e) => e.stopPropagation()}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className="h-full bg-primary"
              />
            </div>

            {/* Content */}
            <div className="text-center space-y-8 relative z-10">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 50, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -50, rotateX: 90 }}
                transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                className="space-y-6"
                style={{ transformStyle: "preserve-3d" }}
              >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full"
                    style={{ background: `linear-gradient(135deg, ${current.color}, ${current.color}dd)` }}
                  >
                  <Icon size={40} className="text-white w-8 h-8 sm:w-10 sm:h-10" />
                </motion.div>

                <div>
                  <motion.h2
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif mb-2 px-4"
                    style={{
                      background: `linear-gradient(135deg, ${current.color}, ${current.color}dd)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {current.title}
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                    className="text-sm uppercase tracking-widest text-muted-foreground mb-4"
                  >
                    {current.subtitle}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    className="text-sm sm:text-base md:text-lg lg:text-xl text-foreground/80 leading-relaxed max-w-lg mx-auto px-4"
                  >
                    {current.content}
                  </motion.p>
                </div>
              </motion.div>

              {/* Slide Indicators */}
              <div className="flex justify-center gap-2 pt-4">
                {slides.map((_, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{
                      scale: index === currentSlide ? 1.2 : 0.8,
                      opacity: index === currentSlide ? 1 : 0.5,
                    }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className={`w-2 h-2 rounded-full ${
                      index === currentSlide ? "bg-primary" : "bg-primary/30"
                    }`}
                  />
                ))}
              </div>

              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="mt-6 px-6 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
              >
                Skip Rewind
              </motion.button>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-4 right-4 text-primary/10">
              <Heart size={60} fill="currentColor" />
            </div>
            <div className="absolute bottom-4 left-4 text-primary/10">
              <Sparkles size={40} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

