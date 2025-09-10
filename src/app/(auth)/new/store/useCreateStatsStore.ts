import { create } from 'zustand'
import { StatsData } from '@/types/hero.types'

type StatsStore = {
  stats: StatsData
  setField: (key: keyof StatsData, value: number | null) => void
  reset: () => void
}

const initialStats: StatsData = {
  strength: null,
  dexterity: null,
  constitution: null,
  intelligence: null,
  wisdom: null,
  charisma: null,
  proficiency_bonus: null,
}

export const useStatsStore = create<StatsStore>(set => ({
  stats: initialStats,
  setField: (key, value) => set(state => ({ stats: { ...state.stats, [key]: value } })),
  reset: () => set({ stats: initialStats }),
}))
