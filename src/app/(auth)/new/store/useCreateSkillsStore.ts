import { create } from 'zustand'
import { SkillsData, SkillsEntry, ProficiencyType } from '@/types/hero.types'

type SkillsStore = {
  skills: SkillsData
  setField: (
    key: keyof SkillsData,
    entry: Partial<SkillsEntry>,
    base: number | null,
    proficiencyBonus: number | null
  ) => void
  reset: () => void
}

const initialSkills: SkillsData = {
  acrobatics: { proficiency: 'none', extra_bonus: null, total: 0 },
  athletics: { proficiency: 'none', extra_bonus: null, total: 0 },
  history: { proficiency: 'none', extra_bonus: null, total: 0 },
  insight: { proficiency: 'none', extra_bonus: null, total: 0 },
  intimidation: { proficiency: 'none', extra_bonus: null, total: 0 },
  investigation: { proficiency: 'none', extra_bonus: null, total: 0 },
  medicine: { proficiency: 'none', extra_bonus: null, total: 0 },
  nature: { proficiency: 'none', extra_bonus: null, total: 0 },
  perception: { proficiency: 'none', extra_bonus: null, total: 0 },
  performance: { proficiency: 'none', extra_bonus: null, total: 0 },
  persuasion: { proficiency: 'none', extra_bonus: null, total: 0 },
  religion: { proficiency: 'none', extra_bonus: null, total: 0 },
  sleight_of_hand: { proficiency: 'none', extra_bonus: null, total: 0 },
  stealth: { proficiency: 'none', extra_bonus: null, total: 0 },
  survival: { proficiency: 'none', extra_bonus: null, total: 0 },
  arcana: { proficiency: 'none', extra_bonus: null, total: 0 },
  animal_handling: { proficiency: 'none', extra_bonus: null, total: 0 },
  deception: { proficiency: 'none', extra_bonus: null, total: 0 },
}

function computeSkillValue(
  base: number,
  proficiency: ProficiencyType,
  proficiencyBonus: number,
  extraBonus: number
) {
  let value = base + extraBonus
  if (proficiency === 'proficiency') value += proficiencyBonus
  if (proficiency === 'expertise') value += proficiencyBonus * 2
  return value
}

export const useSkillsStore = create<SkillsStore>((set, get) => ({
  skills: initialSkills,

  setField: (key, entry, base, proficiencyBonus) => {
    const current = get().skills[key]

    const total = computeSkillValue(
      base ?? 0,
      entry.proficiency ?? current.proficiency,
      proficiencyBonus ?? 0,
      entry.extra_bonus ?? current.extra_bonus ?? 0
    )

    set(state => ({
      skills: {
        ...state.skills,
        [key]: { ...current, ...entry, total },
      },
    }))
  },

  reset: () => set({ skills: initialSkills }),
}))
