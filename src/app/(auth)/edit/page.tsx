'use client'

import React, { useState, useEffect } from 'react'
import { useActiveHero } from '@/context/ActiveHeroContext'
import { useFetchCharacter } from '@/queries/useFetchCharacter'
import { useUpdateCharacter } from '@/queries/useUpdateCharacter'
import { useCharacterStore } from '@/store/useCharacterStore'
import { useToastStore } from '@/store/useToastStore'
import { useAccount } from '@/context/AccountContext'
import Toast from '@/shared/ui/Toast'
import EditTabs from './components/EditTabs'
import EditTabContent from './components/EditTabContent'

export default function EditPage() {
  const [activeTab, setActiveTab] = useState<string>('Персонаж')
  const { activeHero } = useActiveHero()
  const { user } = useAccount()
  const { hero, stats, combat, skills, savingThrows } = useCharacterStore()
  const updateMutation = useUpdateCharacter()
  const { showToast } = useToastStore()

  useFetchCharacter(activeHero?.id ?? '')

  useEffect(() => {
    if (updateMutation.status === 'success') {
      showToast('Персонаж успешно сохранён!', 'success')
    }
    if (updateMutation.status === 'error') {
      showToast('Ошибка при сохранении. Попробуйте снова.', 'error')
    }
  }, [updateMutation.status, showToast])

  if (!activeHero)
    return <div className="p-6 text-center text-gray-400">Сначала выберите героя</div>
  if (!hero) return <div className="p-6 text-center text-gray-400">Нет данных героя</div>
  if (!user) return <div className="p-6 text-center text-gray-400">Войди в аккаунт</div>

  const handleSave = () => {
    updateMutation.mutate({
      heroId: activeHero.id,
      hero,
      stats,
      combat,
      skills,
      savingThrows,
    })
  }

  return (
    <div className="bg-dark-alt w-full h-full min-h-screen back-vector pt-15">
      <Toast />

      <div className="flex p-6 gap-6 justify-center flex-col md:flex-row">
        <EditTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="md:w-100">
          <EditTabContent activeTab={activeTab} />

          <button
            onClick={handleSave}
            disabled={updateMutation.status === 'pending'}
            className="bg-alt hover:bg-accent text-white font-bold py-2 px-4 mt-5 rounded w-full cursor-pointer transition-all duration-300"
          >
            {updateMutation.status === 'pending' ? 'Сохраняем...' : 'Сохранить все изменения'}
          </button>
        </div>
      </div>
    </div>
  )
}
