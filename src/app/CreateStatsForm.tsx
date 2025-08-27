'use client'

import { useState } from 'react'
import { useStatsFormStore } from '@/store/useStatsFormStore'
import { useCreateStats } from '@/queries/statsQueries'
import ActionButton from '@/ui/ActionButton'
import Input from '@/ui/Input'

interface StatsFormProps {
  heroId: number
  onCreated?: () => void
}

export default function StatsForm({ heroId, onCreated }: StatsFormProps) {
  const {
    strength,
    dexterity,
    constitution,
    intelligence,
    wisdom,
    charisma,
    proficiency_bonus,
    setField,
    reset,
  } = useStatsFormStore()

  const mutation = useCreateStats()
  const [loading, setLoading] = useState(false)

  const statsFields = [
    'strength',
    'dexterity',
    'constitution',
    'intelligence',
    'wisdom',
    'charisma',
    'proficiency_bonus',
  ] as const

  const handleSubmit = async () => {
    const values = [
      strength,
      dexterity,
      constitution,
      intelligence,
      wisdom,
      charisma,
      proficiency_bonus,
    ]
    if (values.some(v => v === null || v === undefined)) {
      return alert('Заполните все поля')
    }

    try {
      setLoading(true)
      await mutation.mutateAsync({
        hero_id: heroId,
        strength,
        dexterity,
        constitution,
        intelligence,
        wisdom,
        charisma,
        proficiency_bonus,
      })
      reset()
      alert('Статы созданы!')
      onCreated?.()
    } catch (err) {
      console.error(err)
      alert('Ошибка при создании статов')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md p-4 bg-gray-800 rounded-md text-white flex flex-col gap-3">
      {[
        'strength',
        'dexterity',
        'constitution',
        'intelligence',
        'wisdom',
        'charisma',
        'proficiency_bonus',
      ].map(stat => (
        <Input
          key={stat}
          type="number"
          placeholder={stat}
          label={stat}
          onChange={e => setField(stat as any, Number(e.target.value))}
        />
      ))}

      <ActionButton type="save" onClick={handleSubmit} disabled={loading} />
    </div>
  )
}
