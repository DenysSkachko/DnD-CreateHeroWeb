'use client'

import { create } from 'zustand'
import { SavingThrowsData, SavingThrowsEntry, ProficiencyType } from '@/types/hero.types'
import { SkillsData, SkillsEntry, HeroData, StatsData, CombatData } from '@/types/hero.types'
import { SKILL_LABELS, SAVING_THROW_LABELS } from '@/data/formLabels'

export function computeSkillValue(
  stat: number,
  proficiency: ProficiencyType,
  proficiency_bonus: number,
  extra_bonus: number = 0
) {
  return (
    stat +
    extra_bonus +
    (proficiency === 'proficiency' ? proficiency_bonus : 0) +
    (proficiency === 'expertise' ? proficiency_bonus * 2 : 0)
  )
}

export const initialHero: Omit<HeroData, 'avatar_file'> = {
  name: '',
  heroclass: '',
  subclass: '',
  race: '',
  level: '',
  avatar_url: null,
}
export const initialStats: StatsData = {
  strength: 0,
  dexterity: 0,
  constitution: 0,
  intelligence: 0,
  wisdom: 0,
  charisma: 0,
  proficiency_bonus: 0,
}
export const initialCombat: CombatData = {
  hp_current: 0,
  hp_max: 0,
  hp_temp: 0,
  armor: 0,
  initiative: 0,
  speed: 0,
}

function initSkills(stats: StatsData): SkillsData {
  const prof = stats.proficiency_bonus ?? 0
  return SKILL_LABELS.reduce((acc, { key, stat_key }) => {
    acc[key] = {
      proficiency: 'none',
      extra_bonus: 0,
      total: computeSkillValue(stats[stat_key as keyof StatsData] ?? 0, 'none', prof),
    }
    return acc
  }, {} as SkillsData)
}

function initSavingThrows(stats: StatsData): SavingThrowsData {
  const prof = stats.proficiency_bonus ?? 0
  return SAVING_THROW_LABELS.reduce((acc, { key }) => {
    acc[key] = {
      proficiency: 'none',
      extra_bonus: 0,
      total: computeSkillValue(stats[key as keyof StatsData] ?? 0, 'none', prof),
    }
    return acc
  }, {} as SavingThrowsData)
}

interface CharacterState {
  hero: HeroData
  avatarFile: File | null
  stats: StatsData
  combat: CombatData
  skills: SkillsData
  savingThrows: SavingThrowsData
  setHeroField: (field: keyof HeroData, value: string | null) => void
  setAvatarFile: (file: File | null) => void
  setStatField: (field: keyof StatsData, value: number | null) => void
  setCombatField: (field: keyof CombatData, value: number | null) => void
  setSkillField: (key: string, entry: Partial<SkillsEntry>) => void
  setSavingThrowField: (key: string, entry: Partial<SavingThrowsEntry>) => void
  reset: () => void
}

export const useCharacterStore = create<CharacterState>((set, get) => ({
  hero: initialHero,
  avatarFile: null,
  stats: initialStats,
  combat: initialCombat,
  skills: initSkills(initialStats),
  savingThrows: initSavingThrows(initialStats),

  setHeroField: (field, value) => set(state => ({ hero: { ...state.hero, [field]: value } })),
  setAvatarFile: file => set({ avatarFile: file }),

  setStatField: (field, value) =>
    set(state => {
      const newStats = { ...state.stats, [field]: value ?? 0 }
      const newSkills = SKILL_LABELS.reduce((acc, { key, stat_key }) => {
        const s = state.skills[key]
        acc[key] = {
          ...s,
          total: computeSkillValue(
            newStats[stat_key as keyof StatsData] ?? 0,
            s.proficiency,
            newStats.proficiency_bonus ?? 0,
            s.extra_bonus ?? 0
          ),
        }
        return acc
      }, {} as SkillsData)
      const newSavingThrows = Object.keys(state.savingThrows).reduce((acc, key) => {
        const s = state.savingThrows[key]
        acc[key] = {
          ...s,
          total: computeSkillValue(
            newStats[key as keyof StatsData] ?? 0,
            s.proficiency,
            newStats.proficiency_bonus ?? 0,
            s.extra_bonus ?? 0
          ),
        }
        return acc
      }, {} as SavingThrowsData)
      return { stats: newStats, skills: newSkills, savingThrows: newSavingThrows }
    }),

  setCombatField: (field, value) =>
    set(state => ({ combat: { ...state.combat, [field]: value ?? 0 } })),

  setSkillField: (key, entry) => {
    const state = get()
    const meta = SKILL_LABELS.find(s => s.key === key)
    if (!meta) return
    const current = state.skills[key]
    const total = computeSkillValue(
      state.stats[meta.stat_key as keyof StatsData] ?? 0,
      entry.proficiency ?? current.proficiency,
      state.stats.proficiency_bonus ?? 0,
      entry.extra_bonus ?? current.extra_bonus ?? 0
    )
    set({ skills: { ...state.skills, [key]: { ...current, ...entry, total } } })
  },

  setSavingThrowField: (key, entry) => {
    const state = get()
    const current = state.savingThrows[key]
    const total = computeSkillValue(
      state.stats[key as keyof StatsData] ?? 0,
      entry.proficiency ?? current.proficiency,
      state.stats.proficiency_bonus ?? 0,
      entry.extra_bonus ?? current.extra_bonus ?? 0
    )
    set({ savingThrows: { ...state.savingThrows, [key]: { ...current, ...entry, total } } })
  },

  reset: () =>
    set({
      hero: initialHero,
      avatarFile: null,
      stats: initialStats,
      combat: initialCombat,
      skills: initSkills(initialStats),
      savingThrows: initSavingThrows(initialStats),
    }),
}))
