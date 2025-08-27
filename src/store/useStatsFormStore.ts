import { create } from 'zustand'

type StatsFormKeys =
  | 'strength'
  | 'dexterity'
  | 'constitution'
  | 'intelligence'
  | 'wisdom'
  | 'charisma'
  | 'proficiency_bonus'

interface StatsFormState {
  strength: number
  dexterity: number
  constitution: number
  intelligence: number
  wisdom: number
  charisma: number
  proficiency_bonus: number
  setField: (field: StatsFormKeys, value: number) => void
  reset: () => void
}

const initialState = {
  strength: 0,
  dexterity: 0,
  constitution: 0,
  intelligence: 0,
  wisdom: 0,
  charisma: 0,
  proficiency_bonus: 0,
}

export const useStatsFormStore = create<StatsFormState>(set => ({
  ...initialState,

  setField: (field, value) => set({ [field]: value }),
  reset: () => set(initialState),
}))
