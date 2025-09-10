export type ProficiencyType = 'none' | 'proficiency' | 'expertise'

export type HeroData = {
  name: string
  heroclass: string
  subclass: string
  race: string
  level: string
  avatar_url: string | null
  avatar_file?: File | null
}

export type CombatData = {
  hp_current: number | null
  hp_max: number | null
  hp_temp: number | null
  armor: number | null
  initiative: number | null
  speed: number | null
}

export type StatsData = {
  strength: number | null
  dexterity: number | null
  constitution: number | null
  intelligence: number | null
  wisdom: number | null
  charisma: number | null
  proficiency_bonus: number | null
}

export type SkillsEntry = {
  proficiency: ProficiencyType
  extra_bonus: number | null
  total: number
}

export type SkillsData = Record<string, SkillsEntry>

export type SavingThrowsEntry = {
  proficiency: ProficiencyType
  extra_bonus: number | null
  total: number
}

export type SavingThrowsData = Record<string, SavingThrowsEntry>
