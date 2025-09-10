'use client'

import { useState } from 'react'
import { Sword, Crosshair, Shield, BookOpen, Eye, Theater, Star, RefreshCcw } from 'lucide-react'
import { StatsData, SavingThrowsData, ProficiencyType } from '@/types/hero.types'

type StatsPreviewProps = {
  stats: StatsData
  savingThrows: SavingThrowsData
}

const statsList = [
  { key: 'strength', label: 'Сила', icon: Sword },
  { key: 'dexterity', label: 'Ловкость', icon: Crosshair },
  { key: 'constitution', label: 'Телосложение', icon: Shield },
  { key: 'intelligence', label: 'Интеллект', icon: BookOpen },
  { key: 'wisdom', label: 'Мудрость', icon: Eye },
  { key: 'charisma', label: 'Харизма', icon: Theater },
]

export default function StatsPreview({ stats, savingThrows }: StatsPreviewProps) {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({})

  const toggleFlip = (key: string) => {
    setFlipped(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const computeSavingThrowValue = (
    base: number,
    proficiency: ProficiencyType,
    proficiencyBonus: number
  ) => {
    switch (proficiency) {
      case 'proficiency':
        return base + proficiencyBonus
      case 'expertise':
        return base + proficiencyBonus * 2
      default:
        return base
    }
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {statsList.map(({ key, label, icon: Icon }) => {
          const statValue = stats[key as keyof StatsData] ?? 0
          const saving = savingThrows[key]
          const proficiencyBonus = stats.proficiency_bonus ?? 0

          const savingValue = saving
            ? computeSavingThrowValue(statValue, saving.proficiency, proficiencyBonus)
            : statValue

          const isFlipped = flipped[key] ?? false

          return (
            <div
              key={key}
              onClick={() => toggleFlip(key)}
              className="relative w-full h-24 cursor-pointer [perspective:1000px]"
            >
              <div
                className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${
                  isFlipped ? '[transform:rotateY(180deg)]' : ''
                }`}
              >

                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-dark-hover border border-alt shadow-md p-2 [backface-visibility:hidden]">
                  <div className="absolute -top-3 bg-dark border border-alt rounded-full p-1.5 shadow-md">
                    <Icon className="w-4 h-4 text-accent" />
                  </div>
                  <p className="text-3xl font-bold text-light mt-3">{statValue}</p>
                  <p className="text-[9px] text-text-alt uppercase tracking-wide text-center">
                    {label}
                  </p>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-alt border border-dark shadow-md p-2 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div className="absolute -top-3 bg-dark border border-alt rounded-full p-1.5 shadow-md">
                    <RefreshCcw className="w-4 h-4 text-accent" />
                  </div>
                  <p className="text-3xl font-bold text-light mt-3">{savingValue}</p>
                  <p className="text-[9px] text-dark uppercase tracking-wide text-center">
                    Спасбросок
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div>
        <div className="flex items-center justify-center gap-2 w-full bg-accent rounded-md py-2 shadow-md mt-4">
          <Star className="w-4 h-4 text-dark" />
          <p className="text-sm uppercase tracking-wide text-dark">Бонус мастерства:</p>
          <span className="text-lg font-bold text-dark">{stats.proficiency_bonus ?? 0}</span>
        </div>
      </div>
    </>
  )
}
