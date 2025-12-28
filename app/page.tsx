"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useMobile } from "@/hooks/use-mobile"
import { InteractiveIntro } from "@/components/interactive-intro"

export default function HomePage() {
  const [showIntro, setShowIntro] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const isMobile = useMobile()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 250, damping: 25, mass: 0.8 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 250, damping: 25, mass: 0.8 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return
    const rect = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set((e.clientX - centerX) / rect.width)
    y.set((e.clientY - centerY) / rect.height)
  }

  if (showIntro) {
    return <InteractiveIntro onComplete={() => setShowIntro(false)} />
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      className="flex flex-col items-center text-center gap-6 sm:gap-8 py-12 sm:py-20 min-h-screen page-home relative"
      style={{ perspective: "1000px" }}
    >
      {/* 3D Portrait Card */}
      <motion.div
        className="relative z-10"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => !isMobile && setIsHovered(true)}
        onMouseLeave={() => {
          if (!isMobile) {
            setIsHovered(false)
            x.set(0)
            y.set(0)
          }
        }}
        style={{
          rotateX: isMobile ? 0 : rotateX,
          rotateY: isMobile ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ scale: 0, rotateY: -180 }}
        animate={{ scale: 1, rotateY: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 180, damping: 20, mass: 0.8 }}
        className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl cursor-pointer"
      >
        <motion.div
          style={{ transform: "translateZ(20px)" }}
          className="w-full h-full"
        >
          <img 
            src="/first%20page.png" 
            alt="Happiness" 
            className="w-full h-full object-cover"
            style={{ objectPosition: "center" }}
          />
        </motion.div>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 bg-primary/10 rounded-full"
            style={{ transform: "translateZ(10px)" }}
          />
        )}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        className="space-y-4 relative z-10"
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.h1
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          className="text-3xl sm:text-5xl md:text-7xl font-serif leading-tight px-4"
          style={{ 
            transformStyle: "preserve-3d",
            background: 'linear-gradient(135deg, oklch(0.45 0.18 330), oklch(0.45 0.18 350))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          To My Dearest <br /> <span className="italic">Happiness</span>
        </motion.h1>
        <motion.p
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          className="text-base sm:text-lg md:text-xl text-muted-foreground font-light max-w-lg mx-auto px-4"
        >
          You came into my life completely out of syllabus and became everything. My Literario Girl 🌻
        </motion.p>
      </motion.div>
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm uppercase tracking-widest text-primary/60 font-medium">December 28, 2024</span>
          <p className="text-xs sm:text-sm text-muted-foreground italic max-w-md px-4">The Day That Started Everything</p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative z-10"
          style={{ transformStyle: "preserve-3d" }}
        >
          <Link href="/timeline">
            <Button size="lg" className="rounded-full px-8 gap-2 group shadow-2xl">
              Enter Our Journey <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  )
}
