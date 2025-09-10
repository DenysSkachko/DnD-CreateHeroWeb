'use client'

import React, { ChangeEvent } from 'react'
import type { HeroData } from '@/types/hero.types'
import Input from '@/shared/ui/Input'
import { FormContainer } from '@/shared/ui/FormContainer'
import FormTitle from '@/shared/ui/FormTitle'
import { HERO_LABELS } from '@/data/formLabels'

interface NewHeroFormProps {
  hero: HeroData
  setField: (key: keyof HeroData, value: string | null) => void
  setAvatarFile: (file: File | null) => void
}

export default function NewHeroForm({ hero, setField, setAvatarFile }: NewHeroFormProps) {
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAvatarFile(e.target.files[0])
    }
  }

  const heroFields: (keyof Omit<HeroData, 'avatar_file'>)[] = [
    'name',
    'race',
    'heroclass',
    'subclass',
    'level',
  ]

  return (
    <FormContainer>
      <FormTitle> Персонаж </FormTitle>
      {heroFields.map(field => (
        <div key={field}>
          <Input
            type="text"
            placeholder={HERO_LABELS[field].label}
            label={HERO_LABELS[field].label}
            value={hero[field] ?? ''}
            onChange={e => setField(field, e.target.value)}
            maxLength={HERO_LABELS[field].maxLength}
          />
        </div>
      ))}

      <Input
        type="file"
        label={HERO_LABELS.avatar_file.label}
        accept="image/*"
        onChange={handleFileChange}
        className="file:hidden cursor-pointer"
      />
    </FormContainer>
  )
}
