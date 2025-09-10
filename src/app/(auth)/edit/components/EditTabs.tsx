'use client'

import React from 'react'

type EditTabsProps = {
  activeTab: string
  onTabChange: (tab: string) => void
}

const tabs = ['Персонаж', 'Характеристики', 'Сражение', 'Навыки', 'Спасброски']

export default function EditTabs({ activeTab, onTabChange }: EditTabsProps) {
  return (
    <div className="flex flex-col gap-2">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`flex-1 max-h-13 flex items-center rounded-md pl-4 pr-20 py-1.5 text-xl font-bold uppercase transition-all duration-300 ${
            tab === activeTab
              ? 'text-accent scale-105 bg-dark-hover'
              : 'text-gray-400 hover:text-white bg-dark'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}
