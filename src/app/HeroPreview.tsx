
'use client'

import { useHeroFormStore } from '@/store/useHeroFormStore'

export default function HeroPreview() {
  const { name, heroclass, subclass, race, level } = useHeroFormStore()

  return (
    <div className="bg-gray-700 p-4 rounded-lg text-white shadow-md">
      <h2 className="text-lg font-bold mb-2">Превью персонажа</h2>
      <p><span className="font-semibold">Имя:</span> {name || ''}</p>
      <p><span className="font-semibold">Класс:</span> {heroclass || ''}</p>
      <p><span className="font-semibold">Подкласс:</span> {subclass || ''}</p>
      <p><span className="font-semibold">Раса:</span> {race || ''}</p>
      <p><span className="font-semibold">Уровень:</span> {level || ''}</p>
    </div>
  )
}
