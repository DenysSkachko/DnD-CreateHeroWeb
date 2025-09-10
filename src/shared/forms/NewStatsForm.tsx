'use client'

import React from 'react'
import { type StatsData } from '@/types/hero.types'
import Input from '@/shared/ui/Input'
import { FormContainer } from '@/shared/ui/FormContainer'
import FormTitle from '@/shared/ui/FormTitle'
import { STATS_LABELS } from '@/data/formLabels'

interface NewStatsFormProps {
  stats: StatsData
  setField: (key: keyof StatsData, value: number | null) => void
}

export default function NewStatsForm({ stats, setField }: NewStatsFormProps) {
  const statFields: (keyof StatsData)[] = [
    'strength',
    'dexterity',
    'constitution',
    'intelligence',
    'wisdom',
    'charisma',
    'proficiency_bonus',
  ]

  return (
    <FormContainer>
      <FormTitle> Характеристики </FormTitle>
      {statFields.map(field => (
        <div key={field}>
          <Input
            type="text"
            label={STATS_LABELS[field]}
            placeholder={STATS_LABELS[field]}
            value={stats[field] ?? ''}
            onChange={e => {
              let val = e.target.value.replace(/\D/g, '')
              if (val.length > 2) val = val.slice(0, 2)
              setField(field, val === '' ? null : Number(val))
            }}
          />
        </div>
      ))}
    </FormContainer>
  )
}
