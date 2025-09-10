import { create } from 'zustand'
import { CombatData } from '@/types/hero.types'

type CombatStore = {
  combat: CombatData
  setField: (key: keyof CombatData, value: number | null) => void
  reset: () => void
}

const initialCombat: CombatData = {
  hp_current: null,
  hp_max: null,
  hp_temp: null,
  armor: null,
  initiative: null,
  speed: null,
}

export const useCombatStore = create<CombatStore>(set => ({
  combat: initialCombat,
  setField: (key, value) => set(state => ({ combat: { ...state.combat, [key]: value } })),
  reset: () => set({ combat: initialCombat }),
}))
