'use client'

import React from 'react'
import { type SavingThrowsData, SavingThrowsEntry, ProficiencyType } from '@/types/hero.types'
import SelectProf from '@/shared/ui/SelectProf'
import { FormContainer } from '@/shared/ui/FormContainer'
import FormTitle from '@/shared/ui/FormTitle'
import { SAVING_THROW_LABELS } from '@/data/formLabels'

interface NewSavingThrowsFormProps {
  savingThrows: SavingThrowsData
  setField: (key: string, entry: Partial<SavingThrowsEntry>) => void
}

export default function NewSavingThrowsForm({ savingThrows, setField }: NewSavingThrowsFormProps) {
  const handleChange = (
    key: string,
    field: 'extra_bonus' | 'proficiency',
    value: number | ProficiencyType | null
  ) => {
    const current = savingThrows[key] ?? { proficiency: 'none', extra_bonus: null, total: 0 }

    if (field === 'extra_bonus') {
      setField(key, { ...current, extra_bonus: value as number | null })
    } else {
      setField(key, { ...current, proficiency: (value as ProficiencyType) ?? 'none' })
    }
  }

  if (!savingThrows) return null

  return (
    <FormContainer>
      <FormTitle>Спасброски</FormTitle>
      {SAVING_THROW_LABELS.map(({ key, label }) => {
        const entry = savingThrows[key] ?? { proficiency: 'none', extra_bonus: null, total: 0 }
        const proficiencyValue: ProficiencyType = entry.proficiency ?? 'none'

        return (
          <div
            key={key}
            className="relative flex items-center gap-2 px-2 pb-2 pt-4.5 rounded bg-dark-hover text-light text-xs"
          >
            <span className="absolute -top-2 left-0 bg-alt rounded px-3 text-sm font-medium text-light">
              {label}
            </span>

            <SelectProf
              value={proficiencyValue}
              onChange={val => handleChange(key, 'proficiency', val)}
            />

            <input
              type="number"
              value={entry.extra_bonus ?? ''}
              onChange={e =>
                handleChange(
                  key,
                  'extra_bonus',
                  e.target.value === '' ? null : Number(e.target.value.slice(0, 2))
                )
              }
              className="w-15 text-md p-1 text-center bg-dark rounded focus:outline-none border border-alt"
              placeholder="бонус"
            />
          </div>
        )
      })}
    </FormContainer>
  )
}
