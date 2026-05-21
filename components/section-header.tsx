interface SectionHeaderProps {
  number: string
  title: string
  subtitle: string
}

export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-16">
      <div 
        className="text-[11px] text-[#4A8FE2] tracking-[3px] mb-3 opacity-100"
        style={{ fontFamily: "'Share Tech Mono', monospace" }}
      >
        {number}
      </div>
      <div 
        className="text-[clamp(40px,6vw,72px)] tracking-[3px] text-[#f0f0f0] leading-none"
        style={{ fontFamily: "'Bebas Neue', cursive" }}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      <div 
        className="text-[12px] text-[#666] mt-3 tracking-[1px]"
        style={{ fontFamily: "'Share Tech Mono', monospace" }}
      >
        {subtitle}
      </div>
      <div className="w-10 h-[1px] bg-[#4A8FE2] mt-6" />
    </div>
  )
}
