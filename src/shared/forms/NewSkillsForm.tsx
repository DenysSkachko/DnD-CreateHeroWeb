'use client'

import React from 'react'
import { type SkillsData, SkillsEntry, ProficiencyType } from '@/types/hero.types'
import SelectProf from '@/shared/ui/SelectProf'
import { FormContainer } from '@/shared/ui/FormContainer'
import { SKILL_LABELS } from '@/data/formLabels'

interface NewSkillsFormProps {
  skills: SkillsData
  setField: (key: string, entry: Partial<SkillsEntry>) => void
}

export default function NewSkillsForm({ skills, setField }: NewSkillsFormProps) {
  return (
    <FormContainer>
      <div className="grid grid-cols-2 gap-2">
        {SKILL_LABELS.map(({ key, label }) => {
          const entry = skills[key] ?? { proficiency: 'none', extra_bonus: null, total: 0 }

          return (
            <div
              key={key}
              className="relative flex items-center gap-2 px-2 pb-2 pt-3.5 rounded bg-dark-hover text-light text-xs"
            >
              <span className="absolute -top-2 left-0 bg-alt rounded px-3 text-sm font-medium text-light">
                {label}
              </span>

              <SelectProf
                value={entry.proficiency}
                onChange={val => setField(key, { ...entry, proficiency: val as ProficiencyType })}
              />

              <input
                type="number"
                value={entry.extra_bonus ?? ''}
                onChange={e =>
                  setField(key, {
                    ...entry,
                    extra_bonus: e.target.value === '' ? null : Number(e.target.value.slice(0, 2)),
                  })
                }
                className="w-15 text-md p-1 text-center bg-dark rounded focus:outline-none border border-alt"
                placeholder="бонус"
              />
            </div>
          )
        })}
      </div>
    </FormContainer>
  )
}
