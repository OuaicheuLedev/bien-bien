"use client"

import { SectionHeader } from "@/components/section-header"
import { Footer } from "@/components/footer"
import { EditableText } from "@/components/editable-text"
import { useEditableContent } from "@/hooks/use-editable-content"
import { useEffect, useRef } from "react"

interface LoreData {
  chapitre01Titre: string
  chapitre01Contenu: string
  chapitre02Titre: string
  chapitre02Contenu: string
  chapitre03Titre: string
  chapitre03Contenu: string
  chapitre04Titre: string
  chapitre04Contenu: string
  chapitre05Titre: string
  chapitre05Contenu: string
  chapitre06Titre: string
  chapitre06Contenu: string
}

const defaultLoreData: LoreData = {
  chapitre01Titre: "L'ENFANCE",
  chapitre01Contenu: `J'crois que le premier souvenir que j'ai c'est le bruit des helicos au dessus du bloc. Meme aujourd'hui quand j'en entend un la nuit ca me remet direct la-bas. Les fenetres qui vibraient, les lumieres qui passaient sur les murs de la chambre, ma mere qui me disait de pas regarder dehors.

Mais j'regardais quand meme.

Y'avait toujours quelque chose dans ma rue. Des types qui criaient, des bagnoles qui roulaient trop vite, des sirenes, parfois des coups de feu au loin. Quand t'es petit tu comprends pas vraiment que c'est pas normal. Pour toi c'est juste la vie.

On vivait dans un vieux appartement degueulasse dans un bloc plein de fissures. Les escaliers sentaient la pisse et la fumee. Y'avait des tags bleu partout sur les murs et les vieux restaient assis devant le liquor store du coin du matin au soir.

J'ai jamais connu mon pere. Enfin techniquement j'savais son prenom mais ca s'arretait la. Ma mere disait juste qu'il etait "parti". J'ai arrete de poser des questions assez vite parce que chaque fois qu'on parlait de lui elle devenait silencieuse.

Ma mere c'etait pas une mauvaise personne. Elle etait juste fatiguee. Elle faisait des petits tafs parfois. Des fois y'avait un peu d'argent, des fois rien du tout. Y'avait des semaines ou on mangeait surtout des nouilles instantanees et des chips.

Quand j'etais petit elle chantait souvent pendant qu'elle cuisinait. Faux en plus. Horriblement faux. J'me foutais d'elle pour ca et elle me lancait des torchons dessus en rigolant.

J'crois que c'est le seul vrai souvenir heureux que j'ai.

Parce qu'apres elle a change. Petit a petit. Elle restait allongee plus longtemps. Fermait les rideaux meme en pleine journee. Repondait moins quand j'lui parlais. Des fois j'la trouvais assise dans la cuisine dans le noir sans bouger.

Un soir j'suis rentre et l'appart etait silencieux. Pas un silence normal. Un vrai silence qui te donne une boule dans le ventre direct.

J'appelais ma mere mais elle repondait pas. La porte de la salle de bain etait fermee.

J'me rappelle encore de ma main sur la poignee. J'me rappelle du bruit de la tele dans le salon derriere moi. J'me rappelle avoir pousse la porte.

Apres ca tout est flou. Les ambulanciers. Les flics. Les voisins dans le couloir. Et ses pieds qui depassaient du drap blanc.

Pendant longtemps j'ai cru que c'etait ma faute. Parce que le matin meme elle m'avait demande de rester avec elle a la maison et j'avais prefere sortir rejoindre les autres dehors.`,

  chapitre02Titre: "LA RUE",
  chapitre02Contenu: `Vers 11 ans j'etais quasiment tout le temps dehors. Les mecs affilies aux Crips trainaient souvent autour du terrain de basket grillage pres des blocs. Tout le monde les connaissait. Les voitures, les bandanas bleus, les tatouages, les types armes qui parlaient doucement mais que personne osait provoquer.

Quand ils me parlaient j'me sentais important. Meme juste un "yo lil man" ca suffisait.

La premiere fois qu'un ancien m'a donne une taffe sur un joint j'ai tousse comme un malade et tout le monde s'est foutu de ma gueule. Mais apres quelques minutes j'me suis senti... calme. Et j'crois que c'est ca qui m'a detruit. Parce que d'un coup mon cerveau arretait de tourner.

J'pensais plus a ma mere. Plus a l'appartement. Plus au silence.

Apres ca j'ai commence a fumer tous les jours. Puis les pilules sont arrivees. Le lean. La poudre. Tout ce qui pouvait ralentir les pensees.

A 13 ans j'etais deja completement foutu honnetement. Les profs avaient abandonne avec moi depuis longtemps. J'passais mes journees dehors avec les anciens, a faire le guetteur ou courir apres un peu d'argent.

C'est comme ca que la rue te recupere. Pas d'un coup. Petit a petit. On te donne un sentiment de famille quand t'en as plus.

A 14 ans j'etais deja plus souvent dehors qu'a l'interieur. J'connaissais toutes les rues du quartier, tous les raccourcis entre les blocs, les endroits ou fallait jamais rester trop longtemps et ceux ou les keufs passaient jamais.

L'argent venait vite. Et quand t'as grandi en comptant les pieces pour manger, voir des billets dans tes poches ca te retourne le cerveau.`,

  chapitre03Titre: "ELLE",
  chapitre03Contenu: `Puis y'a eu elle. La premiere fois que j'l'ai vu elle attendait le bus avec des ecouteurs sur les oreilles. Elle avait pas l'air d'appartenir au quartier. Pas dans sa facon de parler ou de marcher.

Elle me regardait pas comme les autres meufs du coin qui voyaient deja en moi un futur mort ou un futur detenu. Au debut j'pensais qu'elle se foutait de ma gueule honnetement.

Pourquoi une fille comme elle voudrait parler avec un mec comme moi ?

Mais elle revenait toujours. Parfois elle m'attendait apres les cours meme quand j'y allais plus vraiment. On marchait juste dans le quartier pendant des heures. Elle parlait beaucoup, moi pas trop. J'aimais bien l'ecouter. Avec elle j'avais pas besoin de jouer le mec dur tout le temps.

Une nuit elle m'a demande comment ma mere etait morte. Personne me demandait jamais ca. J'me rappelle avoir senti ma gorge se bloquer direct. Mais au final j'lui ai raconte. Et elle a juste pris ma main sans rien dire.

J'crois que c'est ce soir-la que j'suis tombe amoureux d'elle.

Puis un jour elle m'a annonce qu'elle etait enceinte. J'me rappelle exactement ou on etait. Parking derriere un fast food eclate, en plein milieu de la nuit. J'etais assis sur le capot de ma caisse avec un gobelet de lean a la main.

Quand elle me l'a dit j'ai d'abord cru qu'elle mentait. Puis quand j'ai vu ses yeux j'ai compris que non.`,

  chapitre04Titre: "LA PETITE",
  chapitre04Contenu: `J'me rappelle du jour ou elle est nee. L'hopital sentait les produits chimiques et le cafe froid. J'etais completement stresse mais j'essayais de pas le montrer. J'avais les mains qui tremblaient tellement que j'les cachais dans mon hoodie.

Puis j'ai entendu ma fille pleurer. Et honnetement... j'ai cru que mon coeur allait s'arreter. Quand l'infirmiere me l'a mise dans les bras j'osais presque pas bouger. Elle etait minuscule. Fragile.

Et pendant quelques secondes j'ai vraiment cru que j'pouvais changer. J'regardais son visage et j'me disais : "elle merite pas un pere comme moi".

Y'a des nuits entieres ou j'restais gare devant l'immeuble dans ma Chevy avec la musique tres basse et la fumee qui remplissait l'habitacle pendant que j'regardais les fenetres de l'appart. Parce que j'avais honte. J'voulais pas que ma fille grandisse avec l'image d'un pere completement eclate.

Mais malgre tout... j'aimais cette petite plus que tout.`,

  chapitre05Titre: "LE SOIR OU TOUT A BASCULE",
  chapitre05Contenu: `Plus les mois passaient plus j'voyais qu'elle s'eteignait mais j'refusais de vraiment regarder en face. C'etait plus simple de sortir. Plus simple de me defoncer. Plus simple de rester avec les gars jusqu'au matin.

Une nuit elle m'a demande : "si un jour j'suis plus la tu ferais quoi ?" J'ai rigole nerveusement direct. J'lui ai dit d'arreter de dire des trucs bizarre. Mais elle rigolait pas.

Quelques jours avant... avant tout ca... elle m'a demande de rester a la maison avec elles. Juste une soiree. Elle disait qu'elle voulait pas etre seule. Mais ce soir-la y'avait des histoires dehors, des embrouilles entre gars du quartier et j'me suis dit que j'pouvais pas laisser tomber.

Alors j'lui ai dit : "j'reviens vite". C'est probablement le pire mensonge de toute ma vie.

C'est la derniere image que j'ai d'elles vivantes.

J'me suis reveille le lendemain a l'arriere de ma Chevy. Mon telephone vibrait sans arret. 17 appels manques.

Quand j'suis arrive devant l'immeuble y'avait des voitures de police partout. Les gyrophares rendaient les murs rouges et bleus comme dans un cauchemar.

Puis j'ai vu un brancard. Petit. Beaucoup trop petit.`,

  chapitre06Titre: "APRES",
  chapitre06Contenu: `Apres ca j'ai plus vraiment de souvenir propre du temps. Tout s'est melange. Les jours, les nuits, les endroits... j'arrivais plus a faire la difference. Y'avait juste des moments qui revenaient par morceaux, comme des eclats de verre dans la tete.

Le quartier etait toujours la pourtant. Les memes blocs. Les memes gars. Les memes voitures qui passent trop vite. Mais moi j'etais plus dedans. J'etais la sans etre la.

J'ai continue a sortir par automatisme. J'ai continue a me defoncer parce que j'avais rien d'autre a faire de mon corps. Mais dans ma tete y'avait plus rien qui suivait. Plus de but. Plus de logique. Plus de futur. Juste un vide constant.

Depuis ce jour j'ai continue a vivre dans le quartier mais c'est plus une vie. C'est juste une presence. Je parle quand il faut. Je bouge quand il faut. Je souris parfois meme. Mais dedans y'a plus personne. Juste un mec qui avance parce qu'il sait pas s'arreter.

Et parfois, tres rarement, quand les helicos passent au dessus du bloc la nuit... j'ai encore l'impression d'entendre un bebe pleurer quelque part. Meme si je sais tres bien que c'est impossible.`,
}

interface ChapterProps {
  number: string
  title: string
  content: string
  onTitleChange: (value: string) => void
  onContentChange: (value: string) => void
}

function Chapter({ number, title, content, onTitleChange, onContentChange }: ChapterProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="reveal border-l border-[#1f1f1f] py-10 pl-10 relative transition-colors hover:border-l-[#2D5DA3]"
    >
      <div className="absolute left-[-5px] top-10 w-[9px] h-[9px] bg-[#0a0a0a] border border-[#333] rotate-45 transition-all" />
      <div className="flex items-center gap-2 mb-4">
        <span
          className="text-[10px] text-[#4A8FE2] tracking-[3px] opacity-70"
          style={{ fontFamily: "'Share Tech Mono', monospace" }}
        >
          CHAPITRE {number} //
        </span>
        <EditableText
          value={title}
          onChange={onTitleChange}
          placeholder="TITRE DU CHAPITRE"
          className="text-[10px] text-[#4A8FE2] tracking-[3px] opacity-70"
          style={{ fontFamily: "'Share Tech Mono', monospace" }}
        />
      </div>
      <div className="text-[14px] leading-8 text-[#c8c8c8] max-w-[680px]">
        <EditableText
          value={content}
          onChange={onContentChange}
          placeholder="Cliquez pour ecrire le contenu du chapitre..."
          className="whitespace-pre-wrap"
          multiline
        />
      </div>
    </div>
  )
}

export default function LorePage() {
  const [loreData, updateLore, resetLore] = useEditableContent<LoreData>(
    "savage-lore-data",
    defaultLoreData
  )

  return (
    <main>
      <section
        className="min-h-screen pt-[100px] pb-[60px] px-8 max-w-[1100px] mx-auto"
        style={{ animation: "fadeIn 0.6s ease both" }}
      >
        <SectionHeader
          number="02 // LORE COMPLET"
          title="SON<br>HISTOIRE"
          subtitle="// DE L'ENFANCE A AUJOURD'HUI — CHAQUE BLESSURE"
        />

        <div className="mb-6 flex gap-4 items-center">
          <div
            className="text-[10px] text-[#4A8FE2] tracking-[2px] opacity-70"
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            MODE EDITION ACTIF — CLIQUEZ SUR UN CHAMP POUR LE MODIFIER
          </div>
          <button
            onClick={resetLore}
            className="text-[10px] text-[#666] tracking-[1px] hover:text-[#4A8FE2] transition-colors border border-[#333] px-3 py-1 hover:border-[#4A8FE2]"
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            REINITIALISER
          </button>
        </div>

        <div className="flex flex-col gap-0">
          <Chapter
            number="01"
            title={loreData.chapitre01Titre}
            content={loreData.chapitre01Contenu}
            onTitleChange={(val) => updateLore("chapitre01Titre", val)}
            onContentChange={(val) => updateLore("chapitre01Contenu", val)}
          />

          <Chapter
            number="02"
            title={loreData.chapitre02Titre}
            content={loreData.chapitre02Contenu}
            onTitleChange={(val) => updateLore("chapitre02Titre", val)}
            onContentChange={(val) => updateLore("chapitre02Contenu", val)}
          />

          <Chapter
            number="03"
            title={loreData.chapitre03Titre}
            content={loreData.chapitre03Contenu}
            onTitleChange={(val) => updateLore("chapitre03Titre", val)}
            onContentChange={(val) => updateLore("chapitre03Contenu", val)}
          />

          <Chapter
            number="04"
            title={loreData.chapitre04Titre}
            content={loreData.chapitre04Contenu}
            onTitleChange={(val) => updateLore("chapitre04Titre", val)}
            onContentChange={(val) => updateLore("chapitre04Contenu", val)}
          />

          <Chapter
            number="05"
            title={loreData.chapitre05Titre}
            content={loreData.chapitre05Contenu}
            onTitleChange={(val) => updateLore("chapitre05Titre", val)}
            onContentChange={(val) => updateLore("chapitre05Contenu", val)}
          />

          <Chapter
            number="06"
            title={loreData.chapitre06Titre}
            content={loreData.chapitre06Contenu}
            onTitleChange={(val) => updateLore("chapitre06Titre", val)}
            onContentChange={(val) => updateLore("chapitre06Contenu", val)}
          />
        </div>
      </section>

      <Footer />
    </main>
  )
}
