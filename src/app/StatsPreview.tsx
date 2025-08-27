'use client'

import { useStatsFormStore } from '@/store/useStatsFormStore'

export default function StatsPreview() {
  const {
    strength,
    dexterity,
    constitution,
    intelligence,
    wisdom,
    charisma,
    proficiency_bonus,
  } = useStatsFormStore()

  return (
    <div className="bg-gray-700 p-4 rounded-lg text-white shadow-md max-w-md">
      <h2 className="text-lg font-bold mb-2">Превью статов</h2>
      <p><span className="font-semibold">Сила:</span> {strength}</p>
      <p><span className="font-semibold">Ловкость:</span> {dexterity}</p>
      <p><span className="font-semibold">Телосложение:</span> {constitution}</p>
      <p><span className="font-semibold">Интеллект:</span> {intelligence}</p>
      <p><span className="font-semibold">Мудрость:</span> {wisdom}</p>
      <p><span className="font-semibold">Харизма:</span> {charisma}</p>
      <p><span className="font-semibold">Бонус владения:</span> {proficiency_bonus}</p>
    </div>
  )
}
