"use client"

import { motion } from "framer-motion"
import { PhotoGallery } from "@/components/photo-gallery"
import { PageNavigation } from "@/components/page-navigation"

export default function PhotosPage() {
  // Add your photos here - replace with your actual photo paths
  const allPhotos = [
    // Example photos - replace these with your actual photos
    "/beautiful-girl-portrait.jpg",
    "/first-meeting-couple.jpg",
    "/romantic-dinner.png",
    "/late-night-conversation.jpg",
    "/holding-hands.jpg",
    // Add more photos here by adding more paths:
    // "/your-photo-1.jpg",
    // "/your-photo-2.jpg",
    // "/your-photo-3.jpg",
  ]

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="py-6 sm:py-10 min-h-screen page-memories relative"
      style={{ perspective: "1000px", zIndex: 1 }}
    >
      <div className="text-center space-y-2 relative z-10 mb-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif px-4" style={{ 
          background: 'linear-gradient(135deg, oklch(0.45 0.18 280), oklch(0.45 0.18 300))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Our Photo Gallery
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground px-4">
          300+ Photos and Counting • Click any photo to view full size
        </p>
      </div>

      <div className="relative z-10">
        <PhotoGallery 
          photos={allPhotos}
          columns={3}
        />
      </div>

      <PageNavigation prevHref="/celebrate" prevLabel="Back to Celebration" nextHref="/" nextLabel="Back to Home" />
    </motion.section>
  )
}




