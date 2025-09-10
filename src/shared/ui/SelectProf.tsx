'use client'

import { useState } from 'react'
import { Circle, Star, Zap } from 'lucide-react'

export type ProficiencyType = 'none' | 'proficiency' | 'expertise'

interface SelectProfProps {
  value: ProficiencyType
  onChange: (value: ProficiencyType) => void
  className?: string
}

const OPTIONS: { value: ProficiencyType; icon: React.ReactNode }[] = [
  { value: 'none', icon: <Circle className="w-4 h-4 text-gray-400" /> },
  { value: 'proficiency', icon: <Star className="w-4 h-4 text-yellow-400" /> },
  { value: 'expertise', icon: <Zap className="w-4 h-4 text-blue-400" /> },
]

export default function SelectProf({ value, onChange, className }: SelectProfProps) {
  const [isOpen, setIsOpen] = useState(false)
  const currentIcon = OPTIONS.find(opt => opt.value === value)?.icon

  return (
    <div className={`relative ${className ?? ''}`}>
      <button
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        className="w-12 flex items-center justify-center gap-1 p-1 bg-dark rounded text-sm focus:outline-none border border-alt"
      >
        {currentIcon}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-full bg-dark border border-alt rounded shadow-lg z-10">
          {OPTIONS.map(opt => (
            <div
              key={opt.value}
              className="flex items-center justify-center p-1 hover:bg-dark-hover cursor-pointer"
              onClick={() => {
                onChange(opt.value)
                setIsOpen(false)
              }}
            >
              {opt.icon}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
