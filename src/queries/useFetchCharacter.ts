'use client'

import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'
import { useCharacterStore } from '@/store/useCharacterStore'
import { ProficiencyType, HeroData, CombatData, StatsData } from '@/types/hero.types'

export const useFetchCharacter = (heroId: string) => {
  const { setHeroField, setStatField, setCombatField, setSkillField, setSavingThrowField } =
    useCharacterStore()

  return useQuery({
    queryKey: ['hero', heroId],
    queryFn: async () => {
      if (!heroId) throw new Error('No heroId provided')

      // ------------------ Hero ------------------
      const { data: heroData, error: heroError } = await supabase
        .from('hero')
        .select('*')
        .eq('id', heroId)
        .single()
      if (heroError || !heroData) throw heroError || new Error('Hero not found')

      Object.entries(heroData).forEach(([key, value]) => {
        setHeroField(key as keyof HeroData, value as string)
      })

      // ------------------ Combat ------------------
      const { data: combatData, error: combatError } = await supabase
        .from('combat')
        .select('*')
        .eq('hero_id', heroId)
        .single()
      if (combatError || !combatData) throw combatError || new Error('Combat not found')

      Object.entries(combatData).forEach(([key, value]) => {
        setCombatField(key as keyof CombatData, value as number | null)
      })

      // ------------------ Stats ------------------
      const { data: statsRows, error: statsError } = await supabase
        .from('hero_stats')
        .select('*')
        .eq('hero_id', heroId)
      if (statsError) throw statsError

      statsRows?.forEach((row: any) => {
        setStatField(row.stat_key as keyof StatsData, row.value)
      })

      // ------------------ Saving Throws ------------------
      const { data: savingRows, error: savingError } = await supabase
        .from('hero_saving_throws')
        .select('*')
        .eq('hero_id', heroId)
      if (savingError) throw savingError

      savingRows?.forEach((row: any) => {
        setSavingThrowField(row.stat_key, {
          proficiency: (row.proficiency ?? 'none') as ProficiencyType,
          extra_bonus: row.extra_bonus ?? 0,
        })
      })

      // ------------------ Skills ------------------
      const { data: skillsRows, error: skillsError } = await supabase
        .from('hero_skills')
        .select('*')
        .eq('hero_id', heroId)
      if (skillsError) throw skillsError

      skillsRows?.forEach((row: any) => {
        setSkillField(row.skill_key, {
          proficiency: (row.proficiency ?? 'none') as ProficiencyType,
          extra_bonus: row.extra_bonus ?? 0,
        })
      })

      return heroData
    },
    enabled: !!heroId,
  })
}
