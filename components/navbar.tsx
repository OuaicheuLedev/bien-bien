"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 w-full z-[1000] bg-[rgba(10,10,10,0.95)] border-b border-[#1a1a1a] backdrop-blur-sm">
      <div className="max-w-[1100px] mx-auto px-8 flex items-center justify-between h-14">
        <Link 
          href="/" 
          className="font-[var(--font-bebas-neue)] text-[22px] tracking-[3px] text-[#4A8FE2] cursor-pointer relative"
          style={{ fontFamily: "'Bebas Neue', cursive" }}
        >
          <span>SAVAGE</span>
          <span 
            className="absolute left-0 top-0 text-[#6ba8ff] opacity-70 pointer-events-none"
            style={{ animation: 'glitch1 4s infinite' }}
            aria-hidden="true"
          >
            SAVAGE
          </span>
        </Link>
        <div className="flex gap-8 max-md:gap-4">
          <Link 
            href="/trash-house" 
            className={`font-mono text-[11px] tracking-[2px] uppercase transition-colors max-md:text-[10px] ${
              pathname === '/trash-house' ? 'text-[#4A8FE2]' : 'text-[#666] hover:text-[#4A8FE2]'
            }`}
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            01 — TRASH HOUSE
          </Link>
          <Link 
            href="/lore" 
            className={`font-mono text-[11px] tracking-[2px] uppercase transition-colors max-md:text-[10px] ${
              pathname === '/lore' ? 'text-[#4A8FE2]' : 'text-[#666] hover:text-[#4A8FE2]'
            }`}
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            02 — LORE
          </Link>
          <Link 
            href="/profile" 
            className={`font-mono text-[11px] tracking-[2px] uppercase transition-colors max-md:text-[10px] ${
              pathname === '/profile' ? 'text-[#4A8FE2]' : 'text-[#666] hover:text-[#4A8FE2]'
            }`}
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            03 — PROFIL
          </Link>
        </div>
      </div>
    </nav>
  )
}
