import Link from "next/link"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="min-h-screen pt-20 pb-[60px] px-8 max-w-[1100px] mx-auto flex flex-col justify-center" style={{ animation: 'fadeIn 0.6s ease both' }}>
        <div
          className="text-[11px] tracking-[3px] text-[#4A8FE2] mb-4 opacity-80"
          style={{ fontFamily: "'Share Tech Mono', monospace" }}
        >
          {"// DOSSIER PERSONNEL — ACCÈS RESTREINT"}
        </div>

        <div className="relative mb-2">
          <h1
            className="text-[clamp(64px,10vw,120px)] leading-[0.9] tracking-[4px] text-[#f0f0f0]"
            style={{ fontFamily: "'Bebas Neue', cursive" }}
          >
            <span>SAVAGE</span>
            <span
              className="absolute left-0 top-0 text-[#3366ff] opacity-40 pointer-events-none"
              style={{ animation: 'glitch1 6s infinite' }}
              aria-hidden="true"
            >
              SAVAGE
            </span>
            <span
              className="absolute left-0 top-0 text-[#33ffff] opacity-30 pointer-events-none"
              style={{ animation: 'glitch2 6s infinite' }}
              aria-hidden="true"
            >
              SAVAGE
            </span>
          </h1>
        </div>

        <div
          className="text-[clamp(32px,5vw,60px)] tracking-[8px] text-[#666]"
          style={{ fontFamily: "'Bebas Neue', cursive" }}
        >
          DARYL MOORE
        </div>

        <div className="w-[60px] h-[1px] bg-[#4A8FE2] my-8" />

          {/* Navigation Cards */}
          <div className="grid grid-cols-3 gap-[1px] mt-16 bg-[#1a1a1a] max-md:grid-cols-1">
            <Link href="/trash-house" className="bg-[#111] p-6 cursor-pointer transition-colors border-t-2 border-transparent hover:bg-[#161616] hover:border-t-[#4A8FE2] block">
              <div
                className="text-[10px] text-[#4A8FE2] mb-2 tracking-[2px]"
                style={{ fontFamily: "'Share Tech Mono', monospace" }}
              >
                01 //
              </div>
              <div
                className="text-[18px] tracking-[2px] text-[#f0f0f0]"
                style={{ fontFamily: "'Bebas Neue', cursive" }}
              >
                TRASH HOUSE
              </div>
              <div className="text-[12px] text-[#666] mt-1">
                Pourquoi il y est
              </div>
            </Link>

            <Link href="/lore" className="bg-[#111] p-6 cursor-pointer transition-colors border-t-2 border-transparent hover:bg-[#161616] hover:border-t-[#4A8FE2] block">
              <div
                className="text-[10px] text-[#4A8FE2] mb-2 tracking-[2px]"
                style={{ fontFamily: "'Share Tech Mono', monospace" }}
              >
                02 //
              </div>
              <div
                className="text-[18px] tracking-[2px] text-[#f0f0f0]"
                style={{ fontFamily: "'Bebas Neue', cursive" }}
              >
                LORE COMPLET
              </div>
              <div className="text-[12px] text-[#666] mt-1">
                Son histoire entière
              </div>
            </Link>

            <Link href="/profile" className="bg-[#111] p-6 cursor-pointer transition-colors border-t-2 border-transparent hover:bg-[#161616] hover:border-t-[#4A8FE2] block">
              <div
                className="text-[10px] text-[#4A8FE2] mb-2 tracking-[2px]"
                style={{ fontFamily: "'Share Tech Mono', monospace" }}
              >
                03 //
              </div>
              <div
                className="text-[18px] tracking-[2px] text-[#f0f0f0]"
                style={{ fontFamily: "'Bebas Neue', cursive" }}
              >
                PROFIL
              </div>
              <div className="text-[12px] text-[#666] mt-1">
                Identité & détails
              </div>
            </Link>
          </div>
      </section>

      <Footer />
    </main>
  )
}
