import React from 'react'
import FormTitle from '@/shared/ui/FormTitle'
import {
  Dumbbell,
  Footprints,
  Hand,
  EyeOff,
  Landmark,
  Sparkles,
  Leaf,
  Search,
  Church,
  Eye,
  Mountain,
  Stethoscope,
  Brain,
  PawPrint,
  Music,
  Skull,
  UserX,
  MessageCircle,
} from 'lucide-react'
import { SkillsData, StatsData } from '@/types/hero.types'

const skillsList = [
  { key: 'athletics', label: 'Атлетика', attr: 'strength', icon: Dumbbell },
  { key: 'acrobatics', label: 'Акробатика', attr: 'dexterity', icon: Footprints },
  { key: 'sleight_of_hand', label: 'Ловкость рук', attr: 'dexterity', icon: Hand },
  { key: 'stealth', label: 'Скрытность', attr: 'dexterity', icon: EyeOff },
  { key: 'history', label: 'История', attr: 'intelligence', icon: Landmark },
  { key: 'arcana', label: 'Магия', attr: 'intelligence', icon: Sparkles },
  { key: 'nature', label: 'Природа', attr: 'intelligence', icon: Leaf },
  { key: 'investigation', label: 'Анализ', attr: 'intelligence', icon: Search },
  { key: 'religion', label: 'Религия', attr: 'intelligence', icon: Church },
  { key: 'perception', label: 'Внимательность', attr: 'wisdom', icon: Eye },
  { key: 'survival', label: 'Выживание', attr: 'wisdom', icon: Mountain },
  { key: 'medicine', label: 'Медицина', attr: 'wisdom', icon: Stethoscope },
  { key: 'insight', label: 'Проницательность', attr: 'wisdom', icon: Brain },
  { key: 'animal_handling', label: 'Уход за животными', attr: 'wisdom', icon: PawPrint },
  { key: 'performance', label: 'Выступление', attr: 'charisma', icon: Music },
  { key: 'intimidation', label: 'Запугивание', attr: 'charisma', icon: Skull },
  { key: 'deception', label: 'Обман', attr: 'charisma', icon: UserX },
  { key: 'persuasion', label: 'Убеждение', attr: 'charisma', icon: MessageCircle },
]
type SkillsPreviewProps = {
  stats: StatsData
  skills: SkillsData
}

export default function SkillsPreview({ stats, skills }: SkillsPreviewProps) {
  const getValue = (key: string, attr: keyof StatsData) => {
    const base = stats[attr] ?? 0
    const bonus = stats.proficiency_bonus ?? 0
    const trained = skills[key]

    if (!trained) return base

    const extra = trained.extra_bonus ?? 0

    if (trained.proficiency === 'proficiency') {
      return base + bonus + extra
    }

    if (trained.proficiency === 'expertise') {
      return base + bonus * 2 + extra
    }

    return base + extra
  }

  return (
    <div className="space-y-3 pt-4 flex flex-col w-full xl:w-90 max-w-130">
      <FormTitle>Навыки</FormTitle>
      <div className="bg-dark-hover rounded-lg text-white shadow-md p-4 flex-1 ">
        <div className="grid grid-cols-2 gap-3">
          {skillsList.map(({ key, label, attr, icon: Icon }) => (
            <div
              key={key}
              className="relative flex items-center gap-2 rounded-lg bg-alt border border-alt shadow-md px-3 py-2 z-10"
            >
              <div className="absolute -left-2 bg-dark border border-alt rounded-full p-1 shadow-md ">
                <Icon className="w-4 h-4 text-accent" />
              </div>
              <div className="flex justify-between items-center w-full pl-3 gap-2">
                <p className="text-[10px] text-light">{label}</p>
                <span className="text-sm font-bold text-accent">
                  {getValue(key, attr as keyof StatsData)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
