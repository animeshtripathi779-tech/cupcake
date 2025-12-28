"use client"

import { motion, AnimatePresence, PanInfo } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { SpotifyEmbed } from "@/components/spotify-embed"
import { useMobile } from "@/hooks/use-mobile"
import { TimelineQuiz } from "@/components/timeline-quiz"

interface TimelineMonth {
  name: string
  theme: string
  desc: string
  img: string
  spotifyTrackId?: string
}

interface SwipeableTimelineProps {
  months: TimelineMonth[]
}

export function SwipeableTimeline({ months }: SwipeableTimelineProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [showQuiz, setShowQuiz] = useState(false)
  const [viewedMonths, setViewedMonths] = useState<Set<number>>(new Set())
  const [lastViewedIndex, setLastViewedIndex] = useState<number | null>(null)
  const isMobile = useMobile()

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      rotateY: direction < 0 ? 45 : -45,
    }),
  }

  const swipeConfidenceThreshold = 10000
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    if (newDirection === 1) {
      const nextIndex = (currentIndex + 1) % months.length
      setCurrentIndex(nextIndex)
      handleMonthView(nextIndex)
    } else {
      const prevIndex = (currentIndex - 1 + months.length) % months.length
      setCurrentIndex(prevIndex)
      handleMonthView(prevIndex)
    }
  }

  const handleMonthView = (index: number) => {
    // Mark this month as viewed
    if (!viewedMonths.has(index)) {
      setViewedMonths(new Set([...viewedMonths, index]))
      setLastViewedIndex(index)
      
      // Show quiz after a short delay (2 seconds) to let them read
      setTimeout(() => {
        setShowQuiz(true)
      }, 2000)
    }
  }

  // Track initial view
  useEffect(() => {
    if (currentIndex === 0 && viewedMonths.size === 0) {
      setViewedMonths(new Set([0]))
      setLastViewedIndex(0)
      setTimeout(() => {
        setShowQuiz(true)
      }, 2000)
    }
  }, [])

  const goToNext = () => paginate(1)
  const goToPrev = () => paginate(-1)

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrev()
      if (e.key === "ArrowRight") goToNext()
    }
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [])

  const currentMonth = months[currentIndex]

  return (
    <div className="relative w-full max-w-4xl mx-auto h-[600px] sm:h-[700px] md:h-[800px] perspective-1000">
      <div className="relative w-full h-full">
        {/* Stack Background Cards - Removed to show only active card */}

        {/* Swipeable Active Card */}
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 280, damping: 35, mass: 0.8 },
              opacity: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
              scale: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
              rotateY: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
            }}
            drag={isMobile ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }: PanInfo) => {
              const swipe = swipePower(offset.x, velocity.x)

              if (swipe < -swipeConfidenceThreshold) {
                goToNext()
              } else if (swipe > swipeConfidenceThreshold) {
                goToPrev()
              }
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing z-30"
            style={{ transformStyle: "preserve-3d" }}
          >
            <Card className="w-full h-full overflow-hidden border-none shadow-2xl bg-card p-0">
              <div className="h-full overflow-hidden relative">
                <img
                  src={currentMonth.img || "/placeholder.jpg"}
                  alt={`${currentMonth.name} - ${currentMonth.theme}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 pb-20 sm:pb-24">
                  <div className="text-white mb-4">
                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-1">
                      {currentMonth.name}
                    </h3>
                    <p className="text-xs sm:text-sm uppercase tracking-widest opacity-90">
                      {currentMonth.theme}
                    </p>
                  </div>
                  <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 sm:p-6 mt-4 max-h-[300px] sm:max-h-[350px] overflow-y-auto">
                    <p className="text-sm sm:text-base md:text-lg text-foreground leading-relaxed mb-4 font-serif">
                      {currentMonth.desc}
                    </p>
                    {currentMonth.spotifyTrackId && (
                      <div className="mt-4">
                        <SpotifyEmbed trackId={currentMonth.spotifyTrackId} theme="black" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrev}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-white/95 hover:bg-white shadow-lg transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-110"
          aria-label="Previous month"
        >
          <ChevronLeft size={24} className="text-primary" />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-white/95 hover:bg-white shadow-lg transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-110"
          aria-label="Next month"
        >
          <ChevronRight size={24} className="text-primary" />
        </button>

        {/* Month Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {months.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                const newDirection = index > currentIndex ? 1 : -1
                setCurrentIndex(index)
                setDirection(newDirection)
                handleMonthView(index)
              }}
              className={`h-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                index === currentIndex
                  ? "bg-primary w-8"
                  : "bg-primary/30 hover:bg-primary/50 w-2"
              }`}
              aria-label={`Go to ${months[index].name}`}
            />
          ))}
        </div>

        {/* Month Counter */}
        <div className="absolute top-4 right-4 z-30 px-3 py-1.5 rounded-full bg-white/95 shadow-lg text-sm font-medium text-primary">
          {currentIndex + 1} / {months.length}
        </div>
      </div>

      {/* Swipe Hint */}
      {isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: [0.4, 0, 0.2, 1] }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 text-xs text-muted-foreground bg-white/90 px-4 py-2 rounded-full"
        >
          Swipe left/right to navigate
        </motion.div>
      )}

      {/* Quiz Popup */}
      <TimelineQuiz
        isOpen={showQuiz}
        onClose={() => setShowQuiz(false)}
        monthName={lastViewedIndex !== null ? months[lastViewedIndex]?.name || "" : ""}
      />
    </div>
  )
}
