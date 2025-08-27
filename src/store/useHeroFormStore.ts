import { create } from 'zustand'

type HeroFormKeys = 'name' | 'heroclass' | 'subclass' | 'race' | 'level'

interface HeroFormState {
  name: string
  heroclass: string
  subclass: string
  race: string
  level: string
  setField: (field: HeroFormKeys, value: string) => void
  reset: () => void
}

const initialState = {
  name: '',
  heroclass: '',
  subclass: '',
  race: '',
  level: '1',
}

export const useHeroFormStore = create<HeroFormState>(set => ({
  ...initialState,

  setField: (field, value) => set({ [field]: value }),
  reset: () => set(initialState),
}))
