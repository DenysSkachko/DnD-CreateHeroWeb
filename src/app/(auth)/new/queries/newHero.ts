import { supabase } from '@/lib/supabaseClient'
import { uploadAvatar } from '@/queries/uploadAvatar'
import type {
  HeroData,
  StatsData,
  CombatData,
  SkillsData,
  SavingThrowsData,
} from '@/types/hero.types'

export const newHero = async (
  hero: HeroData,
  stats: StatsData,
  combat: CombatData,
  savingThrows: SavingThrowsData,
  skills: SkillsData,
  user_id: string
) => {
  // Upload avatar
  let avatar_url: string | null = hero.avatar_url

  if (hero.avatar_file) {
    const uploadedUrl = await uploadAvatar(hero.avatar_file, user_id)
    if (!uploadedUrl) throw new Error('Не удалось загрузить аватар')
    avatar_url = uploadedUrl
  }

  // Create Hero
  const { data: heroData, error: heroError } = await supabase
    .from('hero')
    .insert([
      {
        name: hero.name,
        race: hero.race,
        heroclass: hero.heroclass,
        subclass: hero.subclass,
        level: hero.level,
        avatar_url,
        user_id,
      },
    ])
    .select()
    .single()

  if (heroError || !heroData) throw heroError ?? new Error('Ошибка с формой hero')

  // Create stats with array
  const statsArray = Object.entries(stats).map(([key, value]) => ({
    hero_id: heroData.id,
    stat_key: key,
    value: value ?? 0,
    extra_bonus: 0,
  }))

  const { data: statsData, error: statsError } = await supabase
    .from('hero_stats')
    .insert(statsArray)
    .select()

  if (statsError || !statsData) throw statsError ?? new Error('Ошибка с формой stats')

  // Create combat

  const { data: combatData, error: combatError } = await supabase
    .from('combat')
    .insert([
      {
        hero_id: heroData.id,
        hp_current: combat.hp_current,
        hp_max: combat.hp_max,
        hp_temp: combat.hp_temp,
        armor: combat.armor,
        initiative: combat.initiative,
        speed: combat.speed,
      },
    ])
    .select()
    .single()

  if (combatError || !combatData) throw combatError ?? new Error('Ошибка с формой combat')

  // Create saving throws

  const savingThrowsArray = Object.entries(savingThrows).map(([key, entry]) => ({
    hero_id: heroData.id,
    stat_key: key,
    proficiency: entry.proficiency,
    extra_bonus: entry.extra_bonus ?? 0,
  }))

  const { data: savingThrowsData, error: savingThrowError } = await supabase
    .from('hero_saving_throws')
    .insert(savingThrowsArray)
    .select()

  if (savingThrowError || !savingThrowsData)
    throw savingThrowError ?? new Error('Ошибка с формой saving')

  // Create skills

  const skillsArray = Object.entries(skills).map(([key, entry]) => ({
    hero_id: heroData.id,
    skill_key: key,
    proficiency: entry.proficiency,
    extra_bonus: entry.extra_bonus ?? 0,
  }))

  const { data: skillsData, error: skillsError } = await supabase
    .from('hero_skills')
    .insert(skillsArray)
    .select()

  if (skillsError || !skillsData) throw skillsError ?? new Error('Ошибка с формой skills')

  return {
    hero: heroData,
    stats: statsData,
    combat: combatData,
    savingThrows: savingThrowsData,
    skills: skillsData,
  }
}
