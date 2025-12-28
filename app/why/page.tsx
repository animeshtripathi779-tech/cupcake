"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { PageNavigation } from "@/components/page-navigation"
import { useMobile } from "@/hooks/use-mobile"

export default function WhyPage() {
  const isMobile = useMobile()
  const reasons = [
    "You're my Cupcake 🧁, my Sugarplum 🍬, Mi Favourito 🌻, Mi Developer 💻, my Cutu 🥰, my Chotu 😘, and Mi Sotdu 😴.",
    "Your chubby cheeks and the way you smile… you feel like home.",
    "You're fun-loving, full of energy ⚡️, and always yourself - even when you take tension (project presentation yaad hai? 😂).",
    "The way you laugh - whether at my jokes or at me, it's the way you laugh that stays with me.",
    "You make my normal days extraordinary.",
    "You add that extra sparkle ✨ in even the dullest moments.",
    "You give me memories I didn't even know I needed 📸 - 900+ photos and counting.",
    "Your laugh feels like it resets the room. Your expressions say more than your words.",
    "You make every moment lighter, warmer ☀️.",
    "My thoughts always find their way back to you. Maybe my heart lives in you, or maybe… you are my heart ❤️.",
    "You love differently. Not loud. Not dramatic. You love through showing up, listening, staying, caring.",
    "You became comfort. Warmth. A place my heart could rest.",
    "You made simple things meaningful. You made normal days feel special.",
  ]

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="py-6 sm:py-10 space-y-8 sm:space-y-12 min-h-screen page-why relative"
      style={{ perspective: "1200px", zIndex: 1 }}
    >
      <div className="text-center space-y-4 relative z-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif px-4" style={{ 
          background: 'linear-gradient(135deg, oklch(0.45 0.18 30), oklch(0.45 0.18 40))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Why I Love You
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground px-4">You came completely out of syllabus and became everything. Here's why 💖</p>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">Cupcake 🧁</span>
          <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">Mi Favourito 🌻</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 relative z-10">
        {reasons.map((reason, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: 0, 
              rotateX: -90,
              y: 50,
              scale: 0.8
            }}
            whileInView={{ 
              opacity: 1, 
              rotateX: 0,
              y: 0,
              scale: 1
            }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ 
              delay: i * 0.1,
              duration: 0.6,
              type: "spring",
              stiffness: 100
            }}
            whileHover={!isMobile ? { 
              rotateY: 5,
              rotateX: 5,
              scale: 1.05,
              z: 30,
              boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
            } : {}}
            className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/40 border border-primary/5 hover:bg-primary/5 transition-colors"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              whileHover={{ rotate: 360, scale: 1.2 }}
              transition={{ duration: 0.5 }}
              className="mt-1 text-primary"
            >
              <Heart size={16} fill="currentColor" />
            </motion.div>
            <p className="text-sm sm:text-base text-foreground leading-snug">{reason}</p>
          </motion.div>
        ))}
      </div>

      <PageNavigation prevHref="/timeline" prevLabel="Back to Timeline" nextHref="/letter" nextLabel="Letter" />
    </motion.section>
  )
}

