'use client'

import { useState } from 'react'
import { useCreateHero } from '@/queries/heroQueries'
import { useHeroFormStore } from '@/store/useHeroFormStore'
import ActionButton from '@/ui/ActionButton'
import Input from '@/ui/Input'

interface Props {
  onCreated: (id: number) => void
}

export default function CreateHeroForm({ onCreated }: Props) {
  const { name, heroclass, subclass, race, level, setField, reset } = useHeroFormStore()
  const mutation = useCreateHero()
  const [loading, setLoading] = useState(false)

  const heroFields = ['name', 'heroclass', 'subclass', 'race', 'level'] as const

  const handleSubmit = async () => {
    if (!name || !heroclass || !race) {
      return alert('Заполните обязательные поля')
    }

    try {
      setLoading(true)
      const hero = await mutation.mutateAsync({
        name,
        heroclass,
        subclass,
        race,
        level,
      })
      reset()
      onCreated(hero.id)
    } catch (err) {
      console.error(err)
      alert('Ошибка при создании героя')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md p-4 bg-gray-800 rounded-md text-white flex flex-col gap-3">
      {heroFields.map(field => (
        <Input
          key={field}
          type={field === 'level' ? 'number' : 'text'}
          placeholder={field}
          label={field}
          onChange={e => setField(field, e.target.value)}
        />
      ))}

      <ActionButton type="save" onClick={handleSubmit} disabled={loading} />
    </div>
  )
}
