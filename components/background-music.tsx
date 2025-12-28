"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BackgroundMusicProps {
  musicEnabled: boolean
  src?: string
}

export function BackgroundMusic({ musicEnabled, src = "/piano-music.mp3" }: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    if (!musicEnabled) {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      return
    }

    // Create audio element
    const audio = new Audio(src)
    audio.loop = true
    audio.volume = 0.5 // Soothing volume level
    audioRef.current = audio

    // Try to play (may require user interaction)
    const playPromise = audio.play()
    if (playPromise !== undefined) {
      playPromise.catch((error) => {
        console.log("Auto-play prevented:", error)
        // User interaction required
      })
    }

    return () => {
      audio.pause()
      audio.currentTime = 0
      audioRef.current = null
    }
  }, [musicEnabled, src])

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = 0.5
        setIsMuted(false)
      } else {
        audioRef.current.volume = 0
        setIsMuted(true)
      }
    }
  }

  if (!musicEnabled) return null

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        onClick={toggleMute}
        size="icon"
        variant="outline"
        className="rounded-full bg-white/80 backdrop-blur-sm hover:bg-white shadow-lg"
        aria-label={isMuted ? "Unmute music" : "Mute music"}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </Button>
    </div>
  )
}
