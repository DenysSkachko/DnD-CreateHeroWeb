'use client'

import Input from '@/shared/ui/Input'
import type { CombatData } from '@/types/hero.types'
import { FormContainer } from '@/shared/ui/FormContainer'
import FormTitle from '@/shared/ui/FormTitle'
import { COMBAT_LABELS } from '@/data/formLabels'

interface NewCombatFormProps {
  combat: CombatData
  setField: (key: keyof CombatData, value: number | null) => void
}

export default function NewCombatForm({ combat, setField }: NewCombatFormProps) {
  const combatFields: (keyof CombatData)[] = [
    'hp_current',
    'hp_max',
    'hp_temp',
    'armor',
    'initiative',
    'speed',
  ]
  return (
    <FormContainer>
      <FormTitle> Сражение </FormTitle>
      {combatFields.map(field => (
        <div key={field}>
          <Input
            type="number"
            label={COMBAT_LABELS[field]}
            placeholder={COMBAT_LABELS[field]}
            value={combat[field] ?? ''}
            onChange={e => {
              const val = e.target.value.slice(0, 2)
              setField(field, val === '' ? null : Number(val))
            }}
          />
        </div>
      ))}
    </FormContainer>
  )
}
