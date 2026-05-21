"use client"

import { SectionHeader } from "@/components/section-header"
import { Footer } from "@/components/footer"
import { EditableText } from "@/components/editable-text"
import { useEditableContent } from "@/hooks/use-editable-content"

const defaultContent = {
  intro: "J'ai jamais vraiment su a quel moment j'ai dépassé la limite.",
  para1: "Dans la rue ça se fait pas d'un coup. Tu tombes pas, tu glisse. Et moi j'ai glissé sans m'arrêter.",
  para2: "Au début c'était comme tout le monde. J'consommais pour tenir. Pour dormir. Pour oublier. Dans mon quartier, tout le monde avait un truc. Donc j'me posais pas de question.",
  para3: "Puis j'ai commencé a prendre sans avoir l'argent direct.",
  para4: "Juste \"je rembourse après\".",
  para5: "Un jour. Puis deux. Puis ça devient normal.",
  para6: "Et quand t'es dans cet état là, t'as plus vraiment la notion de ce que tu dois.",
  para7: "Tu crois que ça va s'arranger. Tu crois que t'as le temps.",
  para8: "Mais dans la rue, le temps appartient a personne.",
  section2Title: "LES DETTES",
  para9: "Les dettes ont commencé a s'empiler.",
  para10: "Petit a petit j'ai arrêté de compter. J'évitais certains gars. Certains coins. Certains regards. Mais ça sert a rien de fuir quand tout le monde sait déjà qui t'es.",
  para11: "C'est là que j'ai compris que j'étais trop loin.",
  para12: "J'avais emprunté a des gens du quartier au début… mais ça a fini par dépasser ça. J'ai touché des réseaux que j'aurais jamais du toucher. Des gars qui parlent peu, qui sourient pas, et qui te laisse pas \"oublier\".",
  para13: "Quand t'es endetté là-bas, t'as pas de discussion. T'as pas de délai. T'as juste un problème vivant jusqu'à ce qu'il soit réglé.",
  para14: "Et moi j'étais incapable de régler quoi que ce soit.",
  para15: "J'étais déjà trop cassé, trop défoncé, trop loin dans ma propre merde.",
  section3Title: "KENAN",
  para16: "J'ai essayé de tenir encore un peu. De repousser. De mentir. Comme d'habitude.",
  para17: "Mais ça a fini par remonter jusqu'à quelqu'un de plus haut.",
  para18: "Kenan.",
  para19: "Je l'ai pas connu comme un sauveur. Ni comme un ennemi.",
  para20: "Juste comme quelqu'un qui regarde les situations comme elles sont, sans émotion.",
  para21: "Il m'a pas parlé longtemps.",
  para22: "Il m'a juste dit que ma dette allait pas disparaître. Qu'elle allait changer de main.",
  para23: "Et que moi, j'avais deux options :",
  option1: "disparaître définitivement",
  option2: "ou être \"repris\"",
  para24: "J'avais rien pour payer. Rien pour négocier. Rien pour fuir.",
  para25: "Donc j'ai été repris.",
  conclusion: "C'est comme ça que j'ai fini à la Trash House."
}

export default function TrashHousePage() {
  const [content, updateField, resetContent] = useEditableContent('trash-house-content', defaultContent)

  return (
    <main>
      <section className="min-h-screen pt-[100px] pb-[60px] px-8 max-w-[900px] mx-auto" style={{ animation: 'fadeIn 0.6s ease both' }}>
        <SectionHeader 
          number="01 // TRASH HOUSE"
          title="POURQUOI<br>IL EST LÀ"
          subtitle="// CONTEXTE — AFFILIATION — RAISON D'ÊTRE"
        />
        
        <div className="border border-[#1f1f1f] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#4A8FE2] to-transparent" />
          
          {/* Introduction */}
          <div className="mb-8">
            <EditableText
              value={content.intro}
              onChange={(val) => updateField('intro', val)}
              className="text-[18px] md:text-[22px] text-[#4A8FE2] italic leading-relaxed"
              style={{ fontFamily: "'Share Tech Mono', monospace" }}
            />
          </div>

          {/* Premier bloc narratif */}
          <div className="space-y-6 mb-10 text-[#999] text-[14px] md:text-[15px] leading-[1.8]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
            <EditableText value={content.para1} onChange={(val) => updateField('para1', val)} multiline />
            <EditableText value={content.para2} onChange={(val) => updateField('para2', val)} multiline />
            <EditableText value={content.para3} onChange={(val) => updateField('para3', val)} multiline />
            <div className="text-[#666] italic pl-4 border-l-2 border-[#4A8FE2]/30">
              <EditableText value={content.para4} onChange={(val) => updateField('para4', val)} />
            </div>
            <EditableText value={content.para5} onChange={(val) => updateField('para5', val)} />
            <EditableText value={content.para6} onChange={(val) => updateField('para6', val)} multiline />
            <EditableText value={content.para7} onChange={(val) => updateField('para7', val)} />
            <div className="text-[#ccc]">
              <EditableText value={content.para8} onChange={(val) => updateField('para8', val)} />
            </div>
          </div>

          {/* Section 2: Les dettes */}
          <div className="mb-6">
            <EditableText
              value={content.section2Title}
              onChange={(val) => updateField('section2Title', val)}
              className="text-[12px] text-[#4A8FE2] tracking-[3px] mb-4"
              style={{ fontFamily: "'Share Tech Mono', monospace" }}
            />
            <div className="h-[1px] bg-gradient-to-r from-[#4A8FE2]/50 to-transparent mb-6" />
          </div>

          <div className="space-y-6 mb-10 text-[#999] text-[14px] md:text-[15px] leading-[1.8]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
            <EditableText value={content.para9} onChange={(val) => updateField('para9', val)} />
            <EditableText value={content.para10} onChange={(val) => updateField('para10', val)} multiline />
            <div className="text-[#ccc] text-[16px]">
              <EditableText value={content.para11} onChange={(val) => updateField('para11', val)} />
            </div>
            <EditableText value={content.para12} onChange={(val) => updateField('para12', val)} multiline />
            <EditableText value={content.para13} onChange={(val) => updateField('para13', val)} multiline />
            <EditableText value={content.para14} onChange={(val) => updateField('para14', val)} />
            <div className="text-[#666] italic">
              <EditableText value={content.para15} onChange={(val) => updateField('para15', val)} />
            </div>
          </div>

          {/* Section 3: Kenan */}
          <div className="mb-6">
            <EditableText
              value={content.section3Title}
              onChange={(val) => updateField('section3Title', val)}
              className="text-[12px] text-[#4A8FE2] tracking-[3px] mb-4"
              style={{ fontFamily: "'Share Tech Mono', monospace" }}
            />
            <div className="h-[1px] bg-gradient-to-r from-[#4A8FE2]/50 to-transparent mb-6" />
          </div>

          <div className="space-y-6 mb-10 text-[#999] text-[14px] md:text-[15px] leading-[1.8]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
            <EditableText value={content.para16} onChange={(val) => updateField('para16', val)} />
            <EditableText value={content.para17} onChange={(val) => updateField('para17', val)} />
            <div className="text-[#4A8FE2] text-[20px] my-6">
              <EditableText value={content.para18} onChange={(val) => updateField('para18', val)} />
            </div>
            <EditableText value={content.para19} onChange={(val) => updateField('para19', val)} />
            <div className="text-[#ccc]">
              <EditableText value={content.para20} onChange={(val) => updateField('para20', val)} multiline />
            </div>
            <EditableText value={content.para21} onChange={(val) => updateField('para21', val)} />
            <EditableText value={content.para22} onChange={(val) => updateField('para22', val)} multiline />
            <EditableText value={content.para23} onChange={(val) => updateField('para23', val)} />
            
            {/* Options */}
            <div className="pl-6 space-y-2 text-[#ccc]">
              <div className="flex items-center gap-3">
                <span className="text-[#4A8FE2]">▸</span>
                <EditableText value={content.option1} onChange={(val) => updateField('option1', val)} />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#4A8FE2]">▸</span>
                <EditableText value={content.option2} onChange={(val) => updateField('option2', val)} />
              </div>
            </div>

            <EditableText value={content.para24} onChange={(val) => updateField('para24', val)} />
            <div className="text-[#ccc]">
              <EditableText value={content.para25} onChange={(val) => updateField('para25', val)} />
            </div>
          </div>

          {/* Conclusion */}
          <div className="border-t border-[#1f1f1f] pt-8 mt-8">
            <EditableText
              value={content.conclusion}
              onChange={(val) => updateField('conclusion', val)}
              className="text-[18px] md:text-[20px] text-[#4A8FE2] text-center"
              style={{ fontFamily: "'Share Tech Mono', monospace" }}
            />
          </div>

          {/* Reset button */}
          <div className="mt-8 text-center">
            <button
              onClick={resetContent}
              className="py-2 px-6 border border-[#333] text-[10px] text-[#666] tracking-[2px] hover:border-[#4A8FE2] hover:text-[#4A8FE2] transition-all duration-300"
              style={{ fontFamily: "'Share Tech Mono', monospace" }}
            >
              REINITIALISER
            </button>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
