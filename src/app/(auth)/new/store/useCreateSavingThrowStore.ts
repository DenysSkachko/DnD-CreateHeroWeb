'use client'

import { create } from 'zustand'
import { SavingThrowsData, SavingThrowsEntry, ProficiencyType } from '@/types/hero.types'

type SavingThrowsStore = {
  savingThrows: SavingThrowsData
  setField: (
    key: keyof SavingThrowsData,
    entry: Partial<SavingThrowsEntry>,
    base: number | null,
    proficiencyBonus: number | null
  ) => void
  reset: () => void
}

const initialSavingThrows: SavingThrowsData = {
  strength: { proficiency: 'none', extra_bonus: null, total: 0 },
  dexterity: { proficiency: 'none', extra_bonus: null, total: 0 },
  constitution: { proficiency: 'none', extra_bonus: null, total: 0 },
  intelligence: { proficiency: 'none', extra_bonus: null, total: 0 },
  wisdom: { proficiency: 'none', extra_bonus: null, total: 0 },
  charisma: { proficiency: 'none', extra_bonus: null, total: 0 },
}

function computeSavingThrowValue(
  base: number,
  proficiency: ProficiencyType,
  proficiencyBonus: number,
  extraBonus: number | null
) {
  let value = base + (extraBonus ?? 0)
  if (proficiency === 'proficiency') value += proficiencyBonus
  if (proficiency === 'expertise') value += proficiencyBonus * 2
  return value
}

export const useSavingThrowsStore = create<SavingThrowsStore>((set, get) => ({
  savingThrows: initialSavingThrows,

  setField: (key, entry, base, proficiencyBonus) => {
    const current = get().savingThrows[key]

    const total = computeSavingThrowValue(
      base ?? 0,
      entry.proficiency ?? current.proficiency,
      proficiencyBonus ?? 0,
      entry.extra_bonus ?? current.extra_bonus ?? 0
    )

    set(state => ({
      savingThrows: {
        ...state.savingThrows,
        [key]: { ...current, ...entry, total },
      },
    }))
  },

  reset: () => set({ savingThrows: initialSavingThrows }),
}))
