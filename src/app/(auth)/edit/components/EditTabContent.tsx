'use client'

import NewHeroForm from '@/shared/forms/NewHeroForm'
import NewStatsForm from '@/shared/forms/NewStatsForm'
import NewCombatForm from '@/shared/forms/NewCombatForm'
import NewSkillsForm from '@/shared/forms/NewSkillsForm'
import NewSavingThrowsForm from '@/shared/forms/NewSavingThrowsForm'
import { useCharacterStore } from '@/store/useCharacterStore'

type EditTabContentProps = {
  activeTab: string
}

export default function EditTabContent({ activeTab }: EditTabContentProps) {
  const {
    hero,
    stats,
    combat,
    skills,
    savingThrows,
    setHeroField,
    setAvatarFile,
    setStatField,
    setCombatField,
    setSkillField,
    setSavingThrowField,
  } = useCharacterStore()

  return (
    <>
      {activeTab === 'Персонаж' && (
        <NewHeroForm hero={hero} setField={setHeroField} setAvatarFile={setAvatarFile} />
      )}
      {activeTab === 'Характеристики' && (
        <NewStatsForm stats={stats} setField={setStatField} />
      )}
      {activeTab === 'Сражение' && (
        <NewCombatForm combat={combat} setField={setCombatField} />
      )}
      {activeTab === 'Навыки' && <NewSkillsForm skills={skills} setField={setSkillField} />}
      {activeTab === 'Спасброски' && (
        <NewSavingThrowsForm savingThrows={savingThrows} setField={setSavingThrowField} />
      )}
    </>
  )
}
