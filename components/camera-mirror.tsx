"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useRef, useEffect } from "react"
import { Camera, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CameraMirrorProps {
  message?: string
  onClose?: () => void
}

export function CameraMirror({ 
  message = "YOU'RE THE BEST THING TO HAVE HAPPENED TO ME. LIKE, EVER! THANK YOU FOR EXISTING.",
  onClose 
}: CameraMirrorProps) {
  const [isActive, setIsActive] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [error, setError] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (isActive) {
      startCamera()
    } else {
      stopCamera()
    }

    return () => {
      stopCamera()
    }
  }, [isActive])

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" }, // Front camera
        audio: false
      })
      
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
      setError(null)
    } catch (err) {
      console.error("Error accessing camera:", err)
      setError("Unable to access camera. Please allow camera permissions.")
    }
  }

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
  }

  const handleActivate = () => {
    setIsActive(true)
  }

  const handleClose = () => {
    setIsActive(false)
    stopCamera()
    if (onClose) {
      onClose()
    }
  }

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <AnimatePresence>
        {!isActive ? (
          // Initial State - Card with Message
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="relative bg-black rounded-2xl shadow-2xl overflow-hidden p-8 sm:p-12"
          >
            {/* Decorative Confetti */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ 
                    x: `${(i * 37) % 100}%`,
                    y: `${(i * 23) % 100}%`,
                    scale: 0,
                    rotate: 0
                  }}
                  animate={{ 
                    scale: [0, 1],
                    rotate: 360,
                  }}
                  transition={{
                    duration: 2 + (i % 3),
                    repeat: Infinity,
                    delay: i * 0.1,
                    repeatType: "reverse",
                    ease: [0.4, 0, 0.2, 1]
                  }}
                  className="absolute text-2xl"
                  style={{
                    color: ["#FF6B35", "#4ECDC4", "#FFE66D", "#FF6B9D"][i % 4]
                  }}
                >
                  {["×", "□", "○", "~"][i % 4]}
                </motion.div>
              ))}
            </div>

            {/* Main Message */}
            <div className="relative z-10 text-center space-y-6">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  className="text-4xl sm:text-5xl md:text-6xl font-bold text-orange-500"
                >
                You!
              </motion.h2>
              
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  className="text-white text-lg sm:text-xl md:text-2xl font-medium leading-relaxed px-4"
                >
                {message}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
              >
                <Button
                  onClick={handleActivate}
                  size="lg"
                  className="rounded-full px-8 py-6 text-lg bg-white text-black hover:bg-white/90 gap-2"
                >
                  <Camera size={24} />
                  See Yourself
                </Button>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          // Camera View
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-3xl shadow-2xl overflow-hidden border-4 border-white/20"
            style={{
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1), 0 0 60px rgba(255, 107, 53, 0.3)"
            }}
          >
            {/* Decorative Corner Elements */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-orange-500/50 rounded-tl-3xl z-20"></div>
            <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-orange-500/50 rounded-tr-3xl z-20"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-orange-500/50 rounded-bl-3xl z-20"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-orange-500/50 rounded-br-3xl z-20"></div>

            {/* Video Element */}
            <div className="relative w-full aspect-[4/3] bg-black overflow-hidden rounded-2xl m-2">
              {error ? (
                <div className="absolute inset-0 flex items-center justify-center text-white p-8">
                  <div className="text-center space-y-4">
                    <Camera size={64} className="mx-auto opacity-50" />
                    <p className="text-lg">{error}</p>
                    <Button
                      onClick={handleClose}
                      variant="outline"
                      className="rounded-full"
                    >
                      Close
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                    style={{ transform: "scaleX(-1)" }} // Mirror effect
                  />
                  
                  {/* Gradient Overlay Top */}
                  <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/70 via-black/40 to-transparent pointer-events-none"></div>
                  
                  {/* Gradient Overlay Bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/80 via-black/50 to-transparent pointer-events-none"></div>

                  {/* Overlay Message - Top */}
                  <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 pointer-events-none z-10">
                    <motion.div
                      initial={{ opacity: 0, y: -30, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
                      className="text-center"
                    >
                      <motion.h2
                        className="text-5xl sm:text-6xl md:text-7xl font-black text-orange-500 text-center"
                        style={{ 
                          textShadow: "0 0 20px rgba(255, 107, 53, 0.8), 0 4px 8px rgba(0,0,0,0.9), 0 0 40px rgba(255, 107, 53, 0.4)",
                          WebkitTextStroke: "2px rgba(255, 255, 255, 0.1)"
                        }}
                        animate={{ 
                          textShadow: [
                            "0 0 20px rgba(255, 107, 53, 0.8), 0 4px 8px rgba(0,0,0,0.9), 0 0 40px rgba(255, 107, 53, 0.4)",
                            "0 0 30px rgba(255, 107, 53, 1), 0 4px 8px rgba(0,0,0,0.9), 0 0 60px rgba(255, 107, 53, 0.6)",
                            "0 0 20px rgba(255, 107, 53, 0.8), 0 4px 8px rgba(0,0,0,0.9), 0 0 40px rgba(255, 107, 53, 0.4)"
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        You!
                      </motion.h2>
                    </motion.div>
                  </div>

                  {/* Overlay Message - Bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 pointer-events-none z-10">
                    <motion.div
                      initial={{ opacity: 0, y: 30, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                      className="max-w-3xl mx-auto"
                    >
                      <div 
                        className="relative bg-gradient-to-r from-black/80 via-black/70 to-black/80 backdrop-blur-md px-6 sm:px-8 py-4 sm:py-5 rounded-2xl border-2 border-white/20"
                        style={{
                          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
                        }}
                      >
                        {/* Decorative lines */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
                        
                        <motion.p
                          className="text-white text-base sm:text-lg md:text-xl font-semibold text-center leading-relaxed tracking-wide"
                          style={{
                            textShadow: "0 2px 4px rgba(0,0,0,0.8)"
                          }}
                        >
                          {message}
                        </motion.p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Close Button */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <Button
                      onClick={handleClose}
                      size="icon"
                      variant="outline"
                      className="absolute top-6 right-6 rounded-full bg-white/95 hover:bg-white z-20 shadow-xl border-2 border-gray-200"
                      aria-label="Close camera"
                      style={{
                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)"
                      }}
                    >
                      <X size={20} className="text-gray-800" />
                    </Button>
                  </motion.div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

