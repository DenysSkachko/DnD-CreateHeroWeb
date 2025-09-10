'use client'

import React, { useState } from 'react'
import { useHeroStore } from '../store/useCreateHeroStore'
import { useStatsStore } from '../store/useCreateStatsStore'
import { newHero } from '../queries/newHero'
import NewHeroForm from '@/shared/forms/NewHeroForm'
import NewStatsForm from '@/shared/forms/NewStatsForm'
import { useAccount } from '@/context/AccountContext'
import { useCombatStore } from '../store/useCreateCombatStore'
import NewCombatForm from '@/shared/forms/NewCombatForm'
import { useSkillsStore } from '../store/useCreateSkillsStore'
import NewSkillsForm from '@/shared/forms/NewSkillsForm'
import NewSavingThrowsForm from '@/shared/forms/NewSavingThrowsForm'
import type { SkillsEntry } from '@/types/hero.types'
import { useSavingThrowsStore } from '../store/useCreateSavingThrowStore'
import ActionButton from '@/shared/ui/ActionButton'
import { useToastStore } from '@/store/useToastStore'
import Toast from '@/shared/ui/Toast'

const CreateForm = () => {
  const { hero, setField: setHeroField, setAvatarFile, reset: resetHero } = useHeroStore()
  const { stats, setField: setStatsField, reset: resetStats } = useStatsStore()
  const { combat, setField: setCombatField, reset: resetCombat } = useCombatStore()
  const { skills, setField: setSkillsField, reset: resetSkills } = useSkillsStore()
  const {
    savingThrows,
    setField: setSavingThrowsField,
    reset: resetSavingThrows,
  } = useSavingThrowsStore()
  const { user } = useAccount()
  const { showToast } = useToastStore()

  const [step, setStep] = useState(1)
  const totalSteps = 5
  const [loading, setLoading] = useState(false)

  const validators: Record<number, () => boolean> = {
    1: () => !!(hero.name && hero.race && hero.heroclass && hero.level),
    2: () => !Object.values(stats).some(v => v === null || v === undefined),
    5: () =>
      combat.hp_current !== null &&
      combat.hp_max !== null &&
      combat.armor !== null &&
      combat.initiative !== null &&
      combat.speed !== null,
  }

  const errorMessages: Record<number, string> = {
    1: 'Заполните имя, расу, класс и уровень',
    2: 'Заполните все характеристики',
    5: 'Заполните все параметры боя (HP, броня, инициатива, скорость)',
  }

  const isStepValid = () => (validators[step] ? validators[step]() : true)

  const handleNext = () => {
    if (isStepValid()) {
      setStep(prev => prev + 1)
    } else {
      showToast(errorMessages[step] || 'Заполните обязательные поля', 'error')
    }
  }

  const handleCreate = async () => {
    if (!user) {
      showToast('Не выполнен вход', 'error')
      return
    }

    if (!isStepValid()) {
      showToast(errorMessages[step] || 'Заполните обязательные поля', 'error')
      return
    }

    setLoading(true)
    try {
      await newHero(hero, stats, combat, savingThrows, skills, user.id)
      showToast('Герой успешно создан!', 'success')
      resetHero()
      resetStats()
      resetCombat()
      resetSkills()
      resetSavingThrows()
      setStep(1)
    } catch (err: any) {
      showToast(err.message || 'Ошибка при создании героя', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col w-full xl:w-90 max-w-130 mx-auto xl:m-0">
      <Toast />

      <div>
        {step === 1 && (
          <NewHeroForm hero={hero} setField={setHeroField} setAvatarFile={setAvatarFile} />
        )}
        {step === 2 && <NewStatsForm stats={stats} setField={setStatsField} />}
        {step === 3 && (
          <NewSkillsForm
            skills={skills}
            setField={(key: string, entry: Partial<SkillsEntry>) =>
              setSkillsField(key, entry, 0, 0)
            }
          />
        )}
        {step === 4 && (
          <NewSavingThrowsForm
            savingThrows={savingThrows}
            setField={(key: string, entry) => setSavingThrowsField(key, entry, null, 0)}
          />
        )}
        {step === 5 && <NewCombatForm combat={combat} setField={setCombatField} />}
      </div>

      <div className="flex justify-between mt-4">
        <ActionButton type="back" onClick={() => setStep(prev => prev - 1)} disabled={step === 1} />

        {step < totalSteps ? (
          <ActionButton type="next" onClick={handleNext} />
        ) : (
          <ActionButton type="save" onClick={handleCreate} disabled={loading} />
        )}
      </div>
    </div>
  )
}

export default CreateForm
