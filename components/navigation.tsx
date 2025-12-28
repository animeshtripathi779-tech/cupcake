"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, Calendar, ImageIcon, MessageCircle, Star, Clock } from "lucide-react"

const navItems = [
  { id: "home", label: "Home", icon: Heart, path: "/" },
  { id: "timeline", label: "2025 Journey", icon: Clock, path: "/timeline" },
  { id: "memories", label: "Memories", icon: ImageIcon, path: "/memories" },
  { id: "why", label: "Why You", icon: Star, path: "/why" },
  { id: "letter", label: "Letter", icon: MessageCircle, path: "/letter" },
  { id: "celebrate", label: "Celebrate", icon: Calendar, path: "/celebrate" },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md border border-primary/10 px-4 py-2 rounded-full shadow-lg z-50 flex items-center gap-1 md:gap-2">
      {navItems.map((item) => {
        const isActive = pathname === item.path || (pathname === "/" && item.path === "/")
        return (
          <Link
            key={item.id}
            href={item.path}
            className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all ${
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
            }`}
          >
            <item.icon size={18} />
            <span className="text-xs font-medium hidden md:block">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}




