import { create } from 'zustand'
import { HeroData } from '@/types/hero.types'

type HeroStore = {
  hero: HeroData
  setField: (key: keyof HeroData, value: string | null) => void
  setAvatarFile: (file: File | null) => void
  reset: () => void
}

const initialHero: HeroData = {
  name: '',
  race: '',
  heroclass: '',
  subclass: '',
  level: '',
  avatar_url: null,
  avatar_file: null,
}

export const useHeroStore = create<HeroStore>(set => ({
  hero: initialHero,
  setField: (key, value) =>
    set(state => ({
      hero: { ...state.hero, [key]: value },
    })),
  setAvatarFile: file => set(state => ({ hero: { ...state.hero, avatar_file: file } })),
  reset: () =>
    set({
      hero: initialHero,
    }),
}))
