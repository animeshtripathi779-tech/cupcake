"use client"

import { motion } from "framer-motion"
import { useEffect, useRef } from "react"

interface SpotifyEmbedProps {
  trackId?: string
  playlistId?: string
  albumId?: string
  width?: string
  height?: string
  theme?: "black" | "white"
  startTime?: number // Start time in seconds
  autoPlay?: boolean // Attempt to autoplay (browser may block)
}

export function SpotifyEmbed({ 
  trackId, 
  playlistId, 
  albumId, 
  width = "100%", 
  height = "152",
  theme = "black",
  startTime,
  autoPlay = false
}: SpotifyEmbedProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  // Spotify embed URL format
  let embedUrl = ""
  
  if (trackId) {
    let params = `utm_source=generator&theme=${theme}`
    if (startTime) {
      params += `&t=${startTime}`
    }
    embedUrl = `https://open.spotify.com/embed/track/${trackId}?${params}`
  } else if (playlistId) {
    embedUrl = `https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=${theme}`
  } else if (albumId) {
    embedUrl = `https://open.spotify.com/embed/album/${albumId}?utm_source=generator&theme=${theme}`
  }

  if (!embedUrl) {
    return null
  }

  // Attempt to trigger play when iframe loads
  useEffect(() => {
    if (autoPlay && iframeRef.current) {
      const attemptPlay = () => {
        try {
          // Try to access iframe content and click play button
          const iframe = iframeRef.current
          if (iframe && iframe.contentWindow) {
            // Wait for iframe to fully load
            const checkAndPlay = setInterval(() => {
              try {
                // Try to find and click the play button
                const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document
                if (iframeDoc) {
                  // Look for play button - Spotify uses various selectors
                  const playButton = iframeDoc.querySelector('button[data-testid="play-button"]') ||
                                   iframeDoc.querySelector('button[aria-label*="Play"]') ||
                                   iframeDoc.querySelector('button[title*="Play"]') ||
                                   iframeDoc.querySelector('.control-button[aria-label*="Play"]')
                  
                  if (playButton) {
                    (playButton as HTMLElement).click()
                    clearInterval(checkAndPlay)
                  }
                }
              } catch (e) {
                // Cross-origin restrictions - this is expected
                clearInterval(checkAndPlay)
              }
            }, 100)

            // Stop trying after 3 seconds
            setTimeout(() => clearInterval(checkAndPlay), 3000)
          }
        } catch (e) {
          // Cross-origin restrictions prevent direct access
          console.log("Autoplay attempt blocked by browser policy")
        }
      }

      // Try immediately and after delays
      const timer1 = setTimeout(attemptPlay, 1000)
      const timer2 = setTimeout(attemptPlay, 2000)
      const timer3 = setTimeout(attemptPlay, 3000)

      return () => {
        clearTimeout(timer1)
        clearTimeout(timer2)
        clearTimeout(timer3)
      }
    }
  }, [autoPlay])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full rounded-lg overflow-hidden shadow-lg"
    >
      <iframe
        ref={iframeRef}
        style={{ borderRadius: "12px" }}
        src={embedUrl}
        width={width}
        height={height}
        frameBorder="0"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        className="w-full"
      />
    </motion.div>
  )
}

// Helper function to extract Spotify ID from URL
export function extractSpotifyId(url: string): { type: "track" | "playlist" | "album" | null; id: string | null } {
  const trackMatch = url.match(/spotify\.com\/track\/([a-zA-Z0-9]+)/)
  const playlistMatch = url.match(/spotify\.com\/playlist\/([a-zA-Z0-9]+)/)
  const albumMatch = url.match(/spotify\.com\/album\/([a-zA-Z0-9]+)/)
  
  if (trackMatch) {
    return { type: "track", id: trackMatch[1] }
  } else if (playlistMatch) {
    return { type: "playlist", id: playlistMatch[1] }
  } else if (albumMatch) {
    return { type: "album", id: albumMatch[1] }
  }
  
  return { type: null, id: null }
}

