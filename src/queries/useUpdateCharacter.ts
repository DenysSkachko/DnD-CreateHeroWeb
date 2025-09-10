'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabaseClient'
import { useCharacterStore } from '@/store/useCharacterStore'
import { uploadAvatar } from '@/queries/uploadAvatar'
import type {
  HeroData,
  StatsData,
  CombatData,
  SkillsData,
  SavingThrowsData,
  SkillsEntry,
  SavingThrowsEntry,
} from '@/types/hero.types'

export interface UpdateCharacterParams {
  heroId: string
  hero: HeroData
  stats: StatsData
  combat: CombatData
  skills: SkillsData
  savingThrows: SavingThrowsData
}

export const useUpdateCharacter = () => {
  const queryClient = useQueryClient()
  const { avatarFile } = useCharacterStore.getState()

  return useMutation<boolean, Error, UpdateCharacterParams>({
    mutationFn: async ({ heroId, hero, stats, combat, skills, savingThrows }) => {
      console.log('--- Start updating character ---')
      console.log('Hero:', hero)
      console.log('Stats:', stats)
      console.log('Combat:', combat)
      console.log('Skills:', skills)
      console.log('SavingThrows:', savingThrows)

      // ---------------- Hero + Avatar ----------------
      let heroPayload: HeroData = { ...hero }

      if (avatarFile) {
        console.log('Avatar file present, uploading...')
        const uploadedUrl = await uploadAvatar(avatarFile, heroId)
        if (!uploadedUrl) throw new Error('Не удалось загрузить аватар')
        heroPayload.avatar_url = uploadedUrl
        console.log('Avatar uploaded, URL:', uploadedUrl)
      }

      const { data: heroData, error: heroError } = await supabase
        .from('hero')
        .upsert({ id: heroId, ...heroPayload })
        .select()
        .single()
      if (heroError) throw heroError
      console.log('Hero updated:', heroData)

      // ---------------- Stats ----------------
      const statsPayload = Object.entries(stats).map(([stat_key, value]) => ({
        hero_id: heroId,
        stat_key,
        value,
      }))
      const { error: statsError } = await supabase.from('hero_stats').upsert(statsPayload)
      if (statsError) throw statsError
      console.log('Stats updated')

      // ---------------- Combat ----------------
      const { data: combatData, error: combatError } = await supabase
        .from('combat')
        .upsert({ hero_id: heroId, ...combat })
        .select()
      if (combatError) throw combatError
      console.log('Combat updated:', combatData)

      // ---------------- Skills ----------------
      const skillsPayload = Object.entries(skills).map(([skill_key, entry]) => {
        const skill = entry as SkillsEntry
        console.log('Updating skill:', skill_key, skill)
        return {
          hero_id: heroId,
          skill_key,
          proficiency: (skill.proficiency ?? 'NONE').toLowerCase(),
          extra_bonus: skill.extra_bonus ?? 0,
        }
      })
      const { error: skillsError } = await supabase.from('hero_skills').upsert(skillsPayload)
      if (skillsError) throw skillsError
      console.log('Skills updated')

      // ---------------- Saving Throws ----------------
      const savingThrowsPayload = Object.entries(savingThrows).map(([stat_key, entry]) => {
        const sThrow = entry as SavingThrowsEntry
        console.log('Updating saving throw:', stat_key, sThrow)
        return {
          hero_id: heroId,
          stat_key,
          proficiency: (sThrow.proficiency ?? 'NONE').toLowerCase(),
          extra_bonus: sThrow.extra_bonus ?? 0,
        }
      })
      const { error: savingThrowsError } = await supabase
        .from('hero_saving_throws')
        .upsert(savingThrowsPayload)
      if (savingThrowsError) throw savingThrowsError
      console.log('Saving throws updated')
      console.log('--- Character update complete ---')

      queryClient.invalidateQueries({ queryKey: ['heroes'] })
      return true
    },
  })
}
