"use client"

import { motion } from "framer-motion"
import { PageNavigation } from "@/components/page-navigation"
import { SwipeableTimeline } from "@/components/swipeable-timeline"
import { SpotifyEmbed } from "@/components/spotify-embed"

export default function TimelinePage() {
  const months = [
    { 
      name: "January", 
      theme: "The Quiet Beginning", 
      desc: "January felt like the quiet beginning of something neither of us fully understood. We talked constantly, sometimes for hours, drifting from jokes and college nonsense to deeper conversations about love, fear, family and life. With you, time moved differently. Two hours disappeared like minutes, and even after the calls ended, my thoughts kept circling back to you. I didn't have a label for it yet, but I knew one thing: my days genuinely felt lighter because you were in them.", 
      img: "/jan.jpg",
      spotifyTrackId: ""
    },
    { 
      name: "February", 
      theme: "Distance & Connection", 
      desc: "February brought GATE pressure, so we met less, but somehow the connection didn't fade. We still managed a few moments, a few laughs, and on 13 February I gave you \"All This Love,\" without realizing how accurately it described my heart. Then you went home, and everything shifted to phone calls, reels and late-night chats. Even through the distance, you still felt close, as if something between us was quietly growing without asking either of us for permission.", 
      img: "/feb.jpg",
      spotifyTrackId: ""
    },
    { 
      name: "March", 
      theme: "The Confession", 
      desc: "March changed the tone. You came back on the 19th, and I finally stopped hiding. I confessed that I liked you. The phone drama made the moment chaotic, but underneath all of it, one thing stood out: you didn't disappear. You didn't make it awkward. You stayed. From then on, I began to trust you more deeply, like you weren't just someone I talked to, but someone I could lean on without pretending.", 
      img: "/march.jpg",
      spotifyTrackId: ""
    },
    { 
      name: "April", 
      theme: "Cafes & Conversations", 
      desc: "April was filled with us: cafes, food, music, walks and conversations that made life feel lighter. Somewhere in those days, you asked if I was ready for a relationship, and I said no. Not because you weren't enough, but because fear, overthinking and old scars were louder than my feelings. You didn't punish me for that answer. You stayed patient, gentle, caring, and that's when it became clear that you weren't just someone I liked. You were someone who genuinely cared for me.", 
      img: "/april.jpg",
      spotifyTrackId: ""
    },
    { 
      name: "May", 
      theme: "The Hug at the Station", 
      desc: "In May, I told you again that I liked you, and you honestly said you didn't want to be in a college relationship. On 9 May, when I helped carry your bags and dropped you at the station, you hugged me, and for a brief second everything felt peaceful, simple and right. After that, distance returned, and I finally understood that missing you hurt because somewhere along the way, you had started to matter more than I had been willing to admit.", 
      img: "/may.jpg",
      spotifyTrackId: ""
    },
    { 
      name: "June", 
      theme: "Honesty & Healing", 
      desc: "June was a mix of honesty and healing. I repeated my feelings again, and your answer stayed the same. I went to Banaras, and as always, the city calmed me. But this time it felt different, because seeing you there made it feel almost spiritual. You didn't need to say anything. Just being around you felt like being in a place where my mind could finally rest.", 
      img: "/june.png",
      spotifyTrackId: ""
    },
    { 
      name: "July", 
      theme: "Becoming Part of Your World", 
      desc: "July arrived with you coming back from home, and you felt different. More caring, more protective, more involved. You scolded me when I messed up, nudged me when I was lazy, and somehow those little confrontations felt like quiet care. Our Siyara outing made me feel like I was slowly becoming part of your world rather than just someone passing through it.", 
      img: "/july.jpg",
      spotifyTrackId: ""
    },
    { 
      name: "August", 
      theme: "Rain, Waiting & Emotions", 
      desc: "August was full of rain, waiting, birthdays and emotions piling up. You talked again about the idea of being together, and that's when I realized I had already fallen deeper than I planned. On 19 August I gave you gifts that meant something to me, because they were meant for you. Then came a bad fight around the 21st, but somehow we still found our way back and fixed it, because under all the frustration, we still chose each other.", 
      img: "/aug.jpg",
      spotifyTrackId: ""
    },
    { 
      name: "September", 
      theme: "Colorful & Alive", 
      desc: "September felt colorful and alive. Pardesiya, photos, random adventures, Harry Potter collectibles, and then Navratri. On the 30th, during Garba, it didn't feel like I was just attending a festival. It felt like standing next to someone who made even ordinary moments feel sacred. When you said you wanted to be with me at least during college, it felt like my heart finally matched the direction life was moving.", 
      img: "/sep.jpg",
      spotifyTrackId: ""
    },
    { 
      name: "October", 
      theme: "The Tilt", 
      desc: "October began soft, with pink roses and little gestures that meant far more than they looked. Then everything tilted. We had that fight, and it wasn't just another argument. I said things I should not have said, and worse, I said them in a way that hurt. It wasn't only the words. It was the tone, the ego, the impatience. I should have listened. I should have spoken gently. Instead, I pushed. After that, silence replaced warmth, the Banaras plan quietly died, and I could feel you slowly stepping back from me.", 
      img: "/oct.jpg",
      spotifyTrackId: ""
    },
    { 
      name: "November", 
      theme: "The Distance", 
      desc: "November felt like walking next to someone who used to be close but now felt far away. We still talked, but it was hollow. Updates without feelings. Somewhere in that month, I made the biggest mistake. Not one dramatic moment, but a slow emotional failure. I stopped showing up the way you needed. I overthought instead of being honest. I acted distant when I should have been patient and open. Something in you shifted. You stopped trusting that I was safe to open up to, and by the time I finally realized it, something between us had already broken quietly.", 
      img: "/November.jpg",
      spotifyTrackId: ""
    },
    { 
      name: "December", 
      theme: "The Weight", 
      desc: "December was heavy. We barely met. When we did, conversations were short and empty. There was a void between us I couldn't cross. You didn't trust me the way you once did, and even if I can't point to the exact moment everything changed, I know I played my part in it. And that realization hurts, because through all of this, you had become something sacred to me, almost like a temple, and losing that space felt like losing a part of myself too.", 
      img: "/beautiful-girl-portrait.jpg",
      spotifyTrackId: ""
    },
  ]

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="py-6 sm:py-10 space-y-12 sm:space-y-16 relative min-h-screen page-timeline"
      style={{ perspective: "1200px", zIndex: 1 }}
    >
      <div className="text-center space-y-2 relative z-10 mb-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif italic underline underline-offset-4 sm:underline-offset-8 px-4" style={{ 
          background: 'linear-gradient(135deg, oklch(0.45 0.18 25), oklch(0.45 0.18 20))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textDecorationColor: 'oklch(0.45 0.18 25 / 0.3)'
        }}>
          Our First Year Together
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground font-light px-4">From December 2024 to December 2025 • With you, 2 hours feel like 2 minutes. Every moment is lighter, warmer ☀️</p>
        <p className="text-xs text-muted-foreground/70 px-4 mt-2">Swipe left/right or use arrows to navigate through the months</p>
      </div>

      <div className="relative z-10">
        <SwipeableTimeline months={months} />
      </div>

      {/* Spotify Player Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="pt-8 sm:pt-12 relative z-10 max-w-2xl mx-auto px-4"
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-lg border border-primary/10">
          <SpotifyEmbed trackId="6lanRgr6wXibZr8KgzXxBl" theme="black" />
        </div>
      </motion.div>

      <div className="pt-10 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-primary/30 font-bold">Dec 2024 - Dec 2025 • Our First Year of Love</p>
      </div>

      <PageNavigation prevHref="/" prevLabel="Back to Home" nextHref="/why" nextLabel="Why I Love You" />
    </motion.section>
  )
}
