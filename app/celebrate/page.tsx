"use client"

import { motion } from "framer-motion"
import { Heart, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PageNavigation } from "@/components/page-navigation"
import { RewindShowcase } from "@/components/rewind-showcase"
import { CameraMirror } from "@/components/camera-mirror"
import { useMobile } from "@/hooks/use-mobile"
import { useState } from "react"

export default function CelebratePage() {
  const [showRewind, setShowRewind] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const isMobile = useMobile()
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="py-12 sm:py-20 text-center space-y-8 sm:space-y-12 min-h-screen page-celebrate relative"
      style={{ perspective: "1500px", zIndex: 1 }}
    >
      <div className="space-y-4 relative z-10">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="inline-block text-primary"
        >
          <Heart size={64} fill="currentColor" />
        </motion.div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif px-4" style={{ 
          background: 'linear-gradient(135deg, oklch(0.45 0.18 340), oklch(0.45 0.18 350))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Then, Now, Forever
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-md mx-auto px-4">
          One year since we met. From Literario to now, from ECES to forever. You are everything 💖… My Literario Girl 🌻❣️
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 relative z-10">
        {[
          { theme: "The Past", title: "Literario", desc: "28th Dec 2024 - The Beginning", bg: "bg-primary", text: "text-primary-foreground" },
          { theme: "The Present", title: "One Year Together", desc: "28th Dec 2025 • 900+ Photos, Countless Memories", bg: "bg-secondary", text: "text-secondary-foreground" },
          { theme: "The Future", title: "Always Us", desc: "My Literario Girl 🌻", bg: "bg-primary", text: "text-primary-foreground" },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ rotateY: i === 0 ? -90 : i === 2 ? 90 : 0, opacity: 0, scale: 0.8 }}
            whileInView={{ rotateY: 0, opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: i * 0.2, type: "spring" }}
            whileHover={!isMobile ? { rotateY: i === 1 ? 0 : i === 0 ? 10 : -10, rotateX: 5, scale: 1.05, z: 50 } : {}}
            style={{ transformStyle: "preserve-3d" }}
          >
            <Card className={`${card.bg} ${card.text} p-6 rounded-3xl border-none h-full`}>
              <h4 className="text-sm uppercase tracking-widest opacity-80 mb-2">{card.theme}</h4>
              <p className="text-2xl font-serif italic">{card.title}</p>
              <p className="text-sm opacity-80 mt-2">{card.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="pt-12 relative z-10">
        <h3 className="text-xl sm:text-2xl font-serif text-primary mb-6 sm:mb-8 px-4">Our Numbers 💖</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
          {[
            { num: "1", label: "Year Together" },
            { num: "900+", label: "Photos" },
            { num: "∞", label: "Songs Shared" },
            { num: "∞", label: "Laughs" },
            { num: "2h", label: "Feels Like 2m" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ rotateX: -90, opacity: 0 }}
              whileInView={{ rotateX: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={!isMobile ? { rotateY: 360, scale: 1.1, z: 30 } : {}}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Card className="bg-white/40 backdrop-blur-sm p-3 sm:p-4 rounded-xl sm:rounded-2xl border-none text-center h-full">
                <p className="text-2xl sm:text-3xl font-bold text-primary mb-1">{stat.num}</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Nicknames Section */}
      <div className="pt-12 relative z-10">
        <h3 className="text-xl sm:text-2xl font-serif text-primary mb-4 sm:mb-6 px-4">All Your Names 💕</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {["Cupcake 🧁", "Sugarplum 🍬", "Mi Favourito 🌻", "Mi Developer 💻", "Cutu 🥰", "Chotu 😘", "Mi Sotdu 😴", "Literario Girl 🌻", "Cheeku 😊"].map((name, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-xs sm:text-sm"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Celebrate Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="pt-8 relative z-10"
      >
        <Button
          size="lg"
          className="rounded-full px-8 sm:px-12 py-6 sm:py-8 text-base sm:text-lg font-serif bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-2xl gap-2 sm:gap-3 group w-full sm:w-auto"
          onClick={(e) => {
            // Create celebration effect with hearts
            const button = e.currentTarget
            const rect = button.getBoundingClientRect()
            const centerX = rect.left + rect.width / 2
            const centerY = rect.top + rect.height / 2
            
            const hearts = ['💖', '❤️', '💕', '💗', '💓', '💝', '🌻', '✨']
            
            for (let i = 0; i < 30; i++) {
              const heart = document.createElement('div')
              heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)]
              heart.style.position = 'fixed'
              heart.style.left = `${centerX}px`
              heart.style.top = `${centerY}px`
              heart.style.fontSize = `${20 + Math.random() * 20}px`
              heart.style.pointerEvents = 'none'
              heart.style.zIndex = '9998'
              
              const angle = (Math.PI * 2 * i) / 30
              const distance = 100 + Math.random() * 100
              const x = Math.cos(angle) * distance
              const y = Math.sin(angle) * distance - 50
              
              heart.style.transform = 'translate(-50%, -50%)'
              
              document.body.appendChild(heart)
              
              // Animate
              requestAnimationFrame(() => {
                heart.style.transition = 'all 2s ease-out'
                heart.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1.5)`
                heart.style.opacity = '0'
              })
              
              setTimeout(() => heart.remove(), 2000)
            }
            
            // Show camera mirror first, then rewind
            setTimeout(() => {
              setShowCamera(true)
            }, 500)
          }}
        >
          <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
          Celebrate Us
          <Heart size={24} fill="currentColor" className="group-hover:scale-110 transition-transform" />
        </Button>
      </motion.div>

      <div className="pt-10 space-y-2 relative z-10">
        <p className="text-xs sm:text-sm text-primary/40 font-medium uppercase tracking-[0.2em] px-4">Dec 28, 2024 - Dec 28, 2025</p>
        <p className="text-[10px] sm:text-xs text-muted-foreground italic px-4">One Year Together</p>
      </div>

      <PageNavigation prevHref="/letter" prevLabel="Back to Letter" nextHref="/" nextLabel="Home" />

      {/* Camera Mirror - Shows after Celebrate Us button */}
      {showCamera && (
        <div className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <CameraMirror 
            message="YOU'RE THE BEST THING TO HAVE HAPPENED TO ME. LIKE, EVER! THANK YOU FOR EXISTING."
            onClose={() => {
              setShowCamera(false)
              // Show rewind after camera closes
              setTimeout(() => {
                setShowRewind(true)
              }, 500)
            }}
          />
        </div>
      )}

      {/* Rewind Showcase */}
      <RewindShowcase 
        isOpen={showRewind} 
        onClose={() => setShowRewind(false)} 
      />
    </motion.section>
  )
}

