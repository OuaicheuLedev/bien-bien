"use client"

import { SectionHeader } from "@/components/section-header"
import { Footer } from "@/components/footer"
import { EditableText } from "@/components/editable-text"
import { useEditableContent } from "@/hooks/use-editable-content"

interface ProfileData {
  surnom: string
  statut: string
  nomComplet: string
  prenom: string
  age: string
  dateNaissance: string
  origine: string
  affiliation: string
  descriptionPhysique: string
  traits: string
  objectifsCourtTerme: string
  objectifsMoyenTerme: string
  objectifsLongTerme: string
  anecdotes: string
}

const defaultProfileData: ProfileData = {
  surnom: "SAVAGE",
  statut: "ACTIF — TRASH HOUSE",
  nomComplet: "Daryl Moore",
  prenom: "Daryl",
  age: "",
  dateNaissance: "",
  origine: "",
  affiliation: "CRIPS (ancien) → TRASH HOUSE",
  descriptionPhysique: "",
  traits: "FERME, LOYAL, TRAUMATISE, PROTECTEUR, IMPULSIF, SILENCIEUX",
  objectifsCourtTerme: "",
  objectifsMoyenTerme: "",
  objectifsLongTerme: "",
  anecdotes: "",
}

interface ProfileCardProps {
  label: string
  children: React.ReactNode
  full?: boolean
}

function ProfileCard({ label, children, full }: ProfileCardProps) {
  return (
    <div className={`bg-[#111] p-7 ${full ? "col-span-full max-md:col-span-1" : ""}`}>
      <div
        className="text-[10px] text-[#4A8FE2] tracking-[2px] mb-2 opacity-70"
        style={{ fontFamily: "'Share Tech Mono', monospace" }}
      >
        {label}
      </div>
      {children}
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  return (
    <div
      className="inline-flex items-center gap-2 py-[0.3rem] px-[0.8rem] bg-[#0a1a30] border border-[#2D5DA3] text-[11px] text-[#4A8FE2] tracking-[1px]"
      style={{ fontFamily: "'Share Tech Mono', monospace", animation: "bluepulse 3s infinite" }}
    >
      <span className="w-[6px] h-[6px] bg-[#4A8FE2] rounded-full" />
      {status}
    </div>
  )
}

function Tag({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <span
      onClick={onClick}
      className="py-1 px-3 bg-[#111] border border-[#222] text-[10px] text-[#666] tracking-[1px] cursor-pointer hover:border-[#4A8FE2] hover:text-[#4A8FE2] transition-colors"
      style={{ fontFamily: "'Share Tech Mono', monospace" }}
    >
      {children}
    </span>
  )
}

export default function ProfilePage() {
  const [profileData, updateProfile, resetProfile] = useEditableContent<ProfileData>(
    "savage-profile-data",
    defaultProfileData
  )

  const traits = profileData.traits
    ? profileData.traits.split(",").map((t) => t.trim())
    : []

  return (
    <main>
      <section
        className="min-h-screen pt-[100px] pb-[60px] px-8 max-w-[1100px] mx-auto"
        style={{ animation: "fadeIn 0.6s ease both" }}
      >
        <SectionHeader
          number="03 // PROFIL"
          title="IDENTITE<br>COMPLETE"
          subtitle="// DONNEES PERSONNELLES — FICHE PERSONNAGE"
        />

        <div className="mb-6 flex gap-4 items-center">
          <div
            className="text-[10px] text-[#4A8FE2] tracking-[2px] opacity-70"
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            MODE EDITION ACTIF — CLIQUEZ SUR UN CHAMP POUR LE MODIFIER
          </div>
          <button
            onClick={resetProfile}
            className="text-[10px] text-[#666] tracking-[1px] hover:text-[#4A8FE2] transition-colors border border-[#333] px-3 py-1 hover:border-[#4A8FE2]"
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            REINITIALISER
          </button>
        </div>

        <div className="grid grid-cols-2 gap-[1px] bg-[#1a1a1a] max-md:grid-cols-1">
          <ProfileCard label="SURNOM">
            <EditableText
              value={profileData.surnom}
              onChange={(val) => updateProfile("surnom", val)}
              placeholder="// A RENSEIGNER"
              className="text-[28px] tracking-[2px] text-[#f0f0f0]"
              style={{ fontFamily: "'Bebas Neue', cursive" }}
              multiline
            />
          </ProfileCard>

          <ProfileCard label="STATUT">
            <div className="flex items-center gap-2">
              <span className="w-[6px] h-[6px] bg-[#4A8FE2] rounded-full" />
              <EditableText
                value={profileData.statut}
                onChange={(val) => updateProfile("statut", val)}
                placeholder="// A RENSEIGNER"
                className="text-[11px] text-[#4A8FE2] tracking-[1px]"
                style={{ fontFamily: "'Share Tech Mono', monospace" }}
                multiline
              />
            </div>
          </ProfileCard>

          <ProfileCard label="NOM COMPLET">
            <EditableText
              value={profileData.nomComplet}
              onChange={(val) => updateProfile("nomComplet", val)}
              placeholder="// A RENSEIGNER"
              className="text-[15px] text-[#f0f0f0]"
              multiline
            />
          </ProfileCard>

          <ProfileCard label="PRENOM">
            <EditableText
              value={profileData.prenom}
              onChange={(val) => updateProfile("prenom", val)}
              placeholder="// A RENSEIGNER"
              className="text-[15px] text-[#f0f0f0]"
              multiline
            />
          </ProfileCard>

          <ProfileCard label="AGE">
            <EditableText
              value={profileData.age}
              onChange={(val) => updateProfile("age", val)}
              placeholder="// A RENSEIGNER"
              className="text-[15px] text-[#f0f0f0]"
              multiline
            />
          </ProfileCard>

          <ProfileCard label="DATE DE NAISSANCE">
            <EditableText
              value={profileData.dateNaissance}
              onChange={(val) => updateProfile("dateNaissance", val)}
              placeholder="// A RENSEIGNER"
              className="text-[15px] text-[#f0f0f0]"
              multiline
            />
          </ProfileCard>

          <ProfileCard label="ORIGINE">
            <EditableText
              value={profileData.origine}
              onChange={(val) => updateProfile("origine", val)}
              placeholder="// A RENSEIGNER"
              className="text-[15px] text-[#f0f0f0]"
              multiline
            />
          </ProfileCard>

          <ProfileCard label="AFFILIATION">
            <EditableText
              value={profileData.affiliation}
              onChange={(val) => updateProfile("affiliation", val)}
              placeholder="// A RENSEIGNER"
              className="text-[14px] text-[#f0f0f0]"
              style={{ fontFamily: "'Share Tech Mono', monospace" }}
              multiline
            />
          </ProfileCard>

          <ProfileCard label="DESCRIPTION PHYSIQUE" full>
            <EditableText
              value={profileData.descriptionPhysique}
              onChange={(val) => updateProfile("descriptionPhysique", val)}
              placeholder="// A RENSEIGNER — Taille, corpulence, traits, style vestimentaire..."
              className="text-[14px] text-[#f0f0f0]"
              multiline
            />
          </ProfileCard>

          <ProfileCard label="TRAITS DE CARACTERE" full>
            <EditableText
              value={profileData.traits}
              onChange={(val) => updateProfile("traits", val)}
              placeholder="// A RENSEIGNER — Ex: LOYAL, SILENCIEUX, IMPULSIF..."
              className="text-[12px] text-[#f0f0f0]"
              style={{ fontFamily: "'Share Tech Mono', monospace" }}
              multiline
            />
            {traits.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {traits.map((trait, index) => (
                  <Tag key={index}>{trait.toUpperCase()}</Tag>
                ))}
              </div>
            )}
          </ProfileCard>

          <ProfileCard label="OBJECTIFS" full>
            <div className="space-y-6">
              <div>
                <div
                  className="text-[10px] text-[#4A8FE2] tracking-[2px] mb-2 opacity-70 flex items-center gap-2"
                  style={{ fontFamily: "'Share Tech Mono', monospace" }}
                >
                  <span className="w-2 h-2 bg-[#4A8FE2] rounded-full" />
                  COURT TERME
                </div>
                <EditableText
                  value={profileData.objectifsCourtTerme}
                  onChange={(val) => updateProfile("objectifsCourtTerme", val)}
                  placeholder="// A RENSEIGNER — Objectifs immediats..."
                  className="text-[14px] text-[#f0f0f0]"
                  multiline
                />
              </div>
              <div>
                <div
                  className="text-[10px] text-[#4A8FE2] tracking-[2px] mb-2 opacity-70 flex items-center gap-2"
                  style={{ fontFamily: "'Share Tech Mono', monospace" }}
                >
                  <span className="w-2 h-2 bg-[#2D5DA3] rounded-full" />
                  MOYEN TERME
                </div>
                <EditableText
                  value={profileData.objectifsMoyenTerme}
                  onChange={(val) => updateProfile("objectifsMoyenTerme", val)}
                  placeholder="// A RENSEIGNER — Objectifs a moyen terme..."
                  className="text-[14px] text-[#f0f0f0]"
                  multiline
                />
              </div>
              <div>
                <div
                  className="text-[10px] text-[#4A8FE2] tracking-[2px] mb-2 opacity-70 flex items-center gap-2"
                  style={{ fontFamily: "'Share Tech Mono', monospace" }}
                >
                  <span className="w-2 h-2 bg-[#1a3a5c] rounded-full" />
                  LONG TERME
                </div>
                <EditableText
                  value={profileData.objectifsLongTerme}
                  onChange={(val) => updateProfile("objectifsLongTerme", val)}
                  placeholder="// A RENSEIGNER — Objectifs a long terme..."
                  className="text-[14px] text-[#f0f0f0]"
                  multiline
                />
              </div>
            </div>
          </ProfileCard>

          <ProfileCard label="ANECDOTES / DETAILS SUPPLEMENTAIRES" full>
            <EditableText
              value={profileData.anecdotes}
              onChange={(val) => updateProfile("anecdotes", val)}
              placeholder="// A RENSEIGNER — Habitudes, peurs, tics, objets importants..."
              className="text-[14px] text-[#f0f0f0]"
              multiline
            />
          </ProfileCard>
        </div>
      </section>

      <Footer />
    </main>
  )
}
