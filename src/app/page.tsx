'use client'

import { useState } from 'react'
import Header from '@/shared/Header'
import CreateHeroForm from './CreateHeroForm'
import StatsForm from './CreateStatsForm'
import { useAccount } from '@/context/AccountContext'
import HeroPreview from './HeroPreview'
import StatsPreview from './StatsPreview'

export default function Home() {
  const { user } = useAccount()
  const [createdHeroId, setCreatedHeroId] = useState<number | null>(null)
  const [showHeroForm, setShowHeroForm] = useState(false)

  if (!user) {
    return (
      <>
        <Header />
        <p className="text-center mt-10">Войдите через Google чтобы создать персонажа</p>
      </>
    )
  }

  return (
    <>
      <Header />

      {!showHeroForm && !createdHeroId && (
        <button
          onClick={() => setShowHeroForm(true)}
          className="px-4 py-2 bg-accent text-white rounded-md"
        >
          Создать персонажа
        </button>
      )}

      <div className="p-4 flex gap-6 mt-4">
        {showHeroForm && !createdHeroId && (
          <>
            <CreateHeroForm
              onCreated={(id: number) => {
                setCreatedHeroId(id)
                setShowHeroForm(false) // <- форма пропадает
              }}
            />

            <HeroPreview />
          </>
        )}

        {createdHeroId !== null && (
          <>
            <StatsForm heroId={createdHeroId} onCreated={() => setCreatedHeroId(null)} />
            <StatsPreview />
          </>
        )}
      </div>
    </>
  )
}
