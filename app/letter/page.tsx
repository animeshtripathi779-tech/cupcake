"use client"

import { motion } from "framer-motion"
import { PageNavigation } from "@/components/page-navigation"
import { SpotifyEmbed } from "@/components/spotify-embed"
import { EnvelopeLetter } from "@/components/envelope-letter"

export default function LetterPage() {
  // Darkhaast by Mithoon, Arijit Singh, Sunidhi Chauhan
  // Track ID: 1awtp7rf6ajhGY9BgzCHeZ
  // Start at 39 seconds (adjust this to your preferred section)
  const spotifyTrackId = "1awtp7rf6ajhGY9BgzCHeZ"
  const startTime = 39 // Start at 39 seconds (you can change this)

  const letterContent = `A letter for you

I still remember how it started so casually. A video shoot. A few lines. A smile. Nothing dramatic. No big sign from the universe. Just two people crossing paths, not knowing that one day those simple moments would mean this much.

You came into my life completely "out of syllabus." I wasn't planning anything. I wasn't searching for anything. And then you arrived, quietly, with your laughter, your softness, your stubborn care, your tiny expressions, and somehow you made space in my world without forcing anything.

Sometimes I think love isn't about wanting to own someone.
Sometimes it's the quiet fear of imagining life without them.

Because somewhere between our long calls, chai breaks, dumb jokes, fights, apologies, Nauka walks, train stations, Garba nights, rainy evenings, and those quiet pauses where we didn't say anything but still understood each other… I realized I didn't just like being around you. I was scared of losing you.

Your laugh feels like it resets the room.
Your expressions say more than your words.
Your voice softens when you talk about the people you care for.
Your presence feels like calm I didn't know I needed.

You love differently. Not loud. Not dramatic.
You love through showing up, listening, staying, caring, even when you don't make a big deal out of it. You stood beside me when I was confused, insecure, and honestly, not easy to deal with. You scolded me when I needed it, protected me in your own way, and stayed longer than many people would.

And yes, I hurt you too. There were words I shouldn't have spoken, ways I shouldn't have spoken them, silences that shouldn't have existed. Sometimes my ego was louder than my heart. Sometimes I stepped back when I should have held you steady. Only later I realized… the fear I felt wasn't about losing "a person."

It was the fear of losing you.

You weren't just someone in my life.
You became comfort. Warmth. A place my heart could rest.

You made simple things meaningful.
You made normal days feel special.
You made love feel real instead of dramatic.

And now that I've looked at everything honestly, there's no point pretending.

So I'm saying it clearly, without games, without hiding:

I love you.

Not because I want to possess you, prove something, or win anything…
but because life simply feels gentler, safer, and more beautiful when you're in it.

Whatever happens from here, this part remains true.

In the end, I've stopped running from what my heart has been saying all along. I loved you. I love you. And I will love you, no matter how time moves or where life takes us. So here I am, simply and honestly asking: if there is even a little space in your heart for me… will you be mine?`

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="py-6 sm:py-10 max-w-2xl mx-auto space-y-6 sm:space-y-8 min-h-screen page-letter relative px-4"
      style={{ perspective: "1200px", zIndex: 1 }}
    >
      {/* Spotify Player - At the top */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full relative z-10"
      >
        <SpotifyEmbed 
          trackId={spotifyTrackId} 
          theme="black" 
          startTime={startTime}
          height="152"
        />
      </motion.div>

      {/* Envelope Letter */}
      <div className="relative z-10">
        <EnvelopeLetter letterContent={letterContent} />
      </div>

      <PageNavigation prevHref="/why" prevLabel="Back" nextHref="/celebrate" nextLabel="Celebration" />
    </motion.section>
  )
}

