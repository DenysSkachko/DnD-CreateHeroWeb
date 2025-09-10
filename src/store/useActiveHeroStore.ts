import { create } from 'zustand'

export interface HeroData {
  id: string
  name: string
  heroclass: string
  race: string
  level: number
  avatar_url?: string
}

interface ActiveHeroStore {
  activeHero?: HeroData
  setActiveHero: (hero: HeroData) => void
  clearActiveHero: () => void
  updateField: (key: keyof HeroData, value: HeroData[keyof HeroData]) => void
}

export const useActiveHeroStore = create<ActiveHeroStore>(set => ({
  activeHero: undefined,
  setActiveHero: hero => set({ activeHero: hero }),
  clearActiveHero: () => set({ activeHero: undefined }),
  updateField: (key, value) =>
    set(state =>
      state.activeHero ? { activeHero: { ...state.activeHero, [key]: value } } : state
    ),
}))
