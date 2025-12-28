"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft } from "lucide-react"
import { motion } from "framer-motion"

interface PageNavigationProps {
  nextHref?: string
  prevHref?: string
  nextLabel?: string
  prevLabel?: string
}

export function PageNavigation({ nextHref, prevHref, nextLabel = "Next", prevLabel = "Previous" }: PageNavigationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-12 pb-6 sm:pb-8 px-4"
    >
      {prevHref && (
        <Link href={prevHref}>
          <Button variant="outline" size="lg" className="rounded-full px-4 sm:px-6 gap-2 group w-full sm:w-auto text-sm sm:text-base">
            <ArrowLeft size={16} className="sm:w-[18px] sm:h-[18px] group-hover:-translate-x-1 transition-transform" />
            {prevLabel}
          </Button>
        </Link>
      )}
      {nextHref && (
        <Link href={nextHref}>
          <Button size="lg" className="rounded-full px-6 sm:px-8 gap-2 group w-full sm:w-auto text-sm sm:text-base">
            {nextLabel}
            <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px] group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      )}
    </motion.div>
  )
}

