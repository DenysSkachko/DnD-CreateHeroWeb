'use client'

import { useState } from 'react'
import { Heart, ShieldCheck, Zap, Gauge, Sparkles } from 'lucide-react'

type CombatPreviewProps = {
  combat: {
    hp_current?: number | null
    hp_max?: number | null
    hp_temp?: number | null
    armor?: number | null
    initiative?: number | null
    speed?: number | null
    inspiration?: boolean | null
  }
}

export default function CombatPreview({ combat }: CombatPreviewProps) {
  const [inspiration, setInspiration] = useState(combat.inspiration ?? false)

  const hpPercent =
    combat.hp_max && combat.hp_current != null
      ? Math.max(0, Math.min(100, (combat.hp_current / combat.hp_max) * 100))
      : 0

  const boxes = [
    {
      key: 'armor',
      label: 'Броня',
      value: combat.armor,
      icon: ShieldCheck,
      color: 'text-blue-400',
    },
    { key: 'speed', label: 'Скорость', value: combat.speed, icon: Gauge, color: 'text-green-400' },
    {
      key: 'initiative',
      label: 'Инициатива',
      value: combat.initiative,
      icon: Zap,
      color: 'text-amber-400',
    },
  ] as const

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-dark-hover border border-alt rounded-md p-2 shadow-sm">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Heart
              className={`w-5 h-5 ${
                hpPercent === 100 ? 'fill-red-500 text-red-500' : 'text-red-400'
              }`}
            />
            <span className="text-sm font-semibold text-red-400">HP</span>
          </div>
          {combat.hp_temp != null && combat.hp_temp > 0 && (
            <p className="text-xs text-amber-400 font-semibold">+{combat.hp_temp} временных HP</p>
          )}
          <span className="text-sm text-text-alt">
            {combat.hp_current ?? 0} / {combat.hp_max ?? 0}
          </span>
        </div>
        <div className="w-full h-2 rounded bg-dark overflow-hidden">
          <div
            className="h-2 bg-red-500 transition-all duration-300"
            style={{ width: `${hpPercent}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {boxes.map(({ key, value, icon: Icon, color }) => (
          <div
            key={key}
            className="flex flex-col items-center justify-center bg-dark-hover border border-alt rounded-md p-2 shadow-sm"
          >
            <Icon className={`w-5 h-5 mb-1 ${color}`} />
            <span className="text-sm font-bold text-stone-200">{value ?? '-'}</span>
          </div>
        ))}

        <div
          className={`flex flex-col items-center justify-center border rounded-md p-2 shadow-sm cursor-pointer transition-all duration-200
            ${
              inspiration
                ? 'bg-yellow-400/20 border-yellow-400 shadow-[0_0_15px_3px_rgba(250,204,21,0.7)]'
                : 'bg-dark-hover border border-alt'
            }`}
          onClick={() => setInspiration(!inspiration)}
        >
          <Sparkles
            className={`w-5 h-5 mb-1 ${
              inspiration
                ? 'text-yellow-300 drop-shadow-[0_0_6px_rgba(250,204,21,0.9)]'
                : 'text-purple-400'
            }`}
          />
          <span
            className={`text-sm font-bold ${inspiration ? 'text-yellow-200' : 'text-stone-200'}`}
          >
            {inspiration ? '✓' : '-'}
          </span>
        </div>
      </div>
    </div>
  )
}
