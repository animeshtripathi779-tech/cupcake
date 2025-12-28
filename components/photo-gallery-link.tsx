"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Heart, Image as ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface PhotoGalleryLinkProps {
  isOpen: boolean
  onClose?: () => void
  galleryUrl?: string
}

export function PhotoGalleryLink({ 
  isOpen, 
  onClose,
  galleryUrl = "https://photos.app.goo.gl/Ea6mqkTAvMbTAXgL6"
}: PhotoGalleryLinkProps) {
  if (!isOpen) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[10001] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 backdrop-blur-xl border-2 border-primary/20 p-8 sm:p-12 rounded-3xl shadow-2xl">
              {/* Decorative Hearts */}
              <div className="absolute -top-4 -right-4">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Heart size={40} className="text-primary/30" fill="currentColor" />
                </motion.div>
              </div>
              <div className="absolute -bottom-4 -left-4">
                <motion.div
                  animate={{ rotate: [360, 0] }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                >
                  <Heart size={32} className="text-secondary/30" fill="currentColor" />
                </motion.div>
              </div>

              <div className="relative z-10 text-center space-y-6">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="flex justify-center"
                >
                  <div className="relative">
                    <ImageIcon size={64} className="text-primary" />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
                    />
                  </div>
                </motion.div>

                {/* Title */}
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl sm:text-4xl md:text-5xl font-serif"
                  style={{
                    background: "linear-gradient(135deg, oklch(0.45 0.18 330), oklch(0.45 0.18 350))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Our Photo Gallery 📸
                </motion.h2>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto"
                >
                  Relive all our beautiful moments together. From Literario to now, every smile, every laugh, every memory captured 💖
                </motion.p>

                {/* Gallery Link */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="pt-4"
                >
                  <a
                    href={galleryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button
                      size="lg"
                      className="rounded-full px-8 py-6 text-lg bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-2xl gap-3 group w-full sm:w-auto"
                    >
                      <ImageIcon size={24} className="group-hover:scale-110 transition-transform" />
                      View Our Gallery
                      <ExternalLink size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                  
                  {/* Link Display */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="mt-4 p-4 bg-white/5 rounded-xl border border-primary/10"
                  >
                    <p className="text-xs text-muted-foreground mb-2">Gallery Link:</p>
                    <p className="text-sm text-primary break-all font-mono">
                      {galleryUrl}
                    </p>
                  </motion.div>
                </motion.div>

                {/* Close Button */}
                {onClose && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="pt-4"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={onClose}
                      className="rounded-full"
                    >
                      Close
                    </Button>
                  </motion.div>
                )}
              </div>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

