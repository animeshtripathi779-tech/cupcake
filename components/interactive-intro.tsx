"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sparkles, Heart } from "lucide-react"
import { FloatingHearts } from "@/components/floating-hearts"
import { HeartLoadingBar } from "@/components/heart-loading-bar"

interface InteractiveIntroProps {
  onComplete: () => void
}

export function InteractiveIntro({ onComplete }: InteractiveIntroProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [step, setStep] = useState(0)
  const [isLightMode, setIsLightMode] = useState(false)
  const [decorationsActive, setDecorationsActive] = useState(false)
  const [showSmile, setShowSmile] = useState(false)

  const handleLightsOn = () => {
    setIsLightMode(true)
    setTimeout(() => {
      setStep(1)
    }, 800) // Wait for transition to complete
  }

  const handleSmile = () => {
    setShowSmile(true)
    // Move to next step after showing the smile animation
    setTimeout(() => {
      setStep(2)
    }, 1500) // Show smile for 1.5 seconds then move forward
  }

  const handleDecorate = () => {
    setDecorationsActive(true)
    setTimeout(() => {
      onComplete()
    }, 3000) // Show decorations for 3 seconds before completing
  }

  return (
    <AnimatePresence>
      {/* Loading Screen */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[10001] flex items-center justify-center bg-black"
        >
          <div className="text-center space-y-8 px-4">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 20, mass: 0.8 }}
              className="flex justify-center mb-8"
            >
              <Heart
                size={80}
                className="text-primary"
                fill="currentColor"
              />
            </motion.div>
            <HeartLoadingBar 
              duration={1500}
              onComplete={() => setIsLoading(false)}
            />
          </div>
        </motion.div>
      )}

      {/* Main Intro Steps */}
      {!isLoading && step < 3 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className={`fixed inset-0 z-[10000] flex items-center justify-center transition-colors duration-1000 ease-in-out ${
            isLightMode ? "bg-gradient-to-br from-primary/10 via-background to-secondary/10" : "bg-black"
          }`}
        >
          {/* Step 0: Hello Cupcake - Dark Page */}
          {step === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="text-center space-y-8 px-4"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className="text-4xl sm:text-5xl md:text-6xl font-serif text-white"
              >
                Hello Cupcake 🧁
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              >
                <Button
                  onClick={handleLightsOn}
                  size="lg"
                  className="rounded-full px-8 py-6 text-lg bg-white text-black hover:bg-white/90 gap-2"
                >
                  <Sparkles size={20} />
                  Lights On
                </Button>
              </motion.div>
            </motion.div>
          )}

          {/* Step 1: Smile Please - Light Mode */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="text-center space-y-8 px-4"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl font-serif"
                style={{
                  background: "linear-gradient(135deg, oklch(0.45 0.18 330), oklch(0.45 0.18 350))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Smile Please 😊
              </motion.h2>
              
              {/* Smile Animation */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: showSmile ? 1 : 0.5,
                  scale: showSmile ? 1.2 : 1,
                }}
                transition={{ 
                  duration: 0.6,
                  type: "spring",
                  stiffness: 200,
                  damping: 20
                }}
                className="flex justify-center"
              >
                <motion.div
                  animate={showSmile ? {
                    scale: [1, 1.3],
                    rotate: [0, 10],
                  } : {}}
                  transition={{ 
                    duration: 0.8, 
                    repeat: showSmile ? Infinity : 0,
                    repeatType: "reverse",
                    ease: [0.4, 0, 0.2, 1]
                  }}
                  className="text-8xl sm:text-9xl"
                >
                  {showSmile ? "😄" : "😊"}
                </motion.div>
              </motion.div>

              {!showSmile && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                >
                  <Button
                    onClick={handleSmile}
                    size="lg"
                    className="rounded-full px-8 py-6 text-lg bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    I'm Smiling! 😄
                  </Button>
                </motion.div>
              )}

              {showSmile && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  className="space-y-4"
                >
                  <p className="text-xl text-muted-foreground">
                    Beautiful! ✨
                  </p>
                  <Button
                    onClick={() => setStep(2)}
                    size="lg"
                    className="rounded-full px-8 py-6 text-lg bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                  >
                    Continue
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: [0.4, 0, 0.2, 1] }}
                    >
                      →
                    </motion.span>
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 2: Decorate with Heart Animations */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative w-full h-full overflow-hidden"
            >
              {/* Background with gradient */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20"
              />

              {/* Floating Hearts Animation */}
              {decorationsActive && <FloatingHearts />}

              {/* Additional Heart Burst Animation */}
              {decorationsActive && (
                <>
                  {[...Array(15)].map((_, i) => {
                    const width = typeof window !== 'undefined' ? window.innerWidth : 1920
                    const height = typeof window !== 'undefined' ? window.innerHeight : 1080
                    const angle = (i / 15) * Math.PI * 2
                    const distance = 200 + (i % 5) * 20 // Use index instead of random for consistency
                    return (
                      <motion.div
                        key={`heart-burst-${i}`}
                        initial={{
                          x: width / 2,
                          y: height / 2,
                          scale: 0,
                          opacity: 1,
                        }}
                        animate={{
                          x: width / 2 + Math.cos(angle) * distance,
                          y: height / 2 + Math.sin(angle) * distance,
                          scale: [0, 1.5],
                          opacity: [1, 0],
                          rotate: 360,
                        }}
                        transition={{
                          duration: 2.5,
                          delay: i * 0.1,
                          repeat: Infinity,
                          repeatDelay: 3,
                          repeatType: "reverse",
                          ease: [0.4, 0, 0.2, 1]
                        }}
                        className="absolute"
                      >
                        <Heart
                          size={30 + (i % 3) * 10}
                          className="text-primary"
                          fill="currentColor"
                        />
                      </motion.div>
                    )
                  })}
                </>
              )}

              {/* Sparkles Animation */}
              {decorationsActive && (
                <>
                  {[...Array(25)].map((_, i) => {
                    const width = typeof window !== 'undefined' ? window.innerWidth : 1920
                    const height = typeof window !== 'undefined' ? window.innerHeight : 1080
                    // Use deterministic values based on index to avoid hydration issues
                    const xPos = ((i * 73.7) % width) // Pseudo-random but consistent
                    const yPos = ((i * 47.3) % height)
                    const duration = 2 + (i % 3) * 0.5
                    const delay = (i % 5) * 0.4
                    return (
                      <motion.div
                        key={`sparkle-${i}`}
                        initial={{
                          x: xPos,
                          y: yPos,
                          scale: 0,
                          opacity: 0,
                        }}
                        animate={{
                          scale: [0, 1],
                          opacity: [0, 1],
                          rotate: 360,
                        }}
                        transition={{
                          duration: duration,
                          repeat: Infinity,
                          delay: delay,
                          repeatType: "reverse",
                          ease: [0.4, 0, 0.2, 1]
                        }}
                        className="absolute"
                      >
                        <Sparkles
                          size={15 + (i % 4) * 5}
                          className="text-primary"
                          style={{ opacity: 0.7 }}
                        />
                      </motion.div>
                    )
                  })}
                </>
              )}

              {/* Confetti Effect */}
              {decorationsActive && typeof window !== 'undefined' && (
                <>
                  {[...Array(40)].map((_, i) => {
                    // Use deterministic values based on index to avoid hydration issues
                    const xOffset = ((i * 23.7) % 100) - 50
                    const duration = 3 + (i % 3) * 0.5
                    const delay = (i % 10) * 0.1
                    const size = 10 + (i % 5) * 2
                    const colorIndex = i % 4
                    const isRound = (i % 2) === 0
                    return (
                      <motion.div
                        key={`confetti-${i}`}
                        initial={{
                          x: "50%",
                          y: "-10%",
                          rotate: 0,
                          scale: 0,
                        }}
                        animate={{
                          y: "110%",
                          x: `${50 + xOffset}%`,
                          rotate: 360,
                          scale: [0, 1],
                        }}
                        transition={{
                          duration: duration,
                          delay: delay,
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: [0.4, 0, 0.6, 1]
                        }}
                        className="absolute"
                        style={{
                          width: size,
                          height: size,
                          background: [
                            "oklch(0.45 0.18 330)",
                            "oklch(0.45 0.18 340)",
                            "oklch(0.45 0.18 350)",
                            "oklch(0.45 0.18 320)",
                          ][colorIndex],
                          borderRadius: isRound ? "50%" : "0%",
                        }}
                      />
                    )
                  })}
                </>
              )}

              {/* Main Content */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center space-y-8 px-4">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 180, damping: 20, mass: 0.8 }}
                >
                  <Heart
                    size={100}
                    className="text-primary"
                    fill="currentColor"
                  />
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  className="text-3xl sm:text-4xl md:text-5xl font-serif"
                  style={{
                    background: "linear-gradient(135deg, oklch(0.45 0.18 330), oklch(0.45 0.18 350))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Let's Decorate! ✨
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  className="text-foreground/80 text-lg max-w-md"
                >
                  Adding some magic to make this moment special 💖
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9, duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
                >
                  <Button
                    onClick={handleDecorate}
                    size="lg"
                    className="rounded-full px-8 py-6 text-lg bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                  >
                    Decorate
                    <motion.span
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      ✨
                    </motion.span>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
