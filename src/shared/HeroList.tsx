"use client"

import { useState } from "react"
import { useHeroes, type Hero } from "@/queries/useHeroes"
import { useAccount } from "@/context/AccountContext"
import { useActiveHero } from "@/context/ActiveHeroContext"

export default function HeroDropdown() {
  const { user } = useAccount()
  const { data: heroes = [], isLoading } = useHeroes(user?.id)
  const { activeHero, setActiveHero, clearActiveHero } = useActiveHero()

  const [open, setOpen] = useState(false)

  if (isLoading) return <div className="text-gray-400">Загрузка...</div>
  if (!heroes.length) return <div className="text-gray-400">Нет персонажей</div>

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="h-11 sm:min-w-40  flex items-center justify-between gap-2 px-3 py-2 rounded-md bg-dark-hover hover:bg-alt"
      >
        {activeHero ? (
          <>
            <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-900">
              {activeHero.avatar_url ? (
                <img
                  src={activeHero.avatar_url}
                  alt={activeHero.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-xs text-gray-400 flex items-center justify-center h-full">
                  ?
                </div>
              )}
            </div>
            <span className="hidden sm:block text-sm font-medium">{activeHero.name}</span>
          </>
        ) : (
          <span className="text-md text-text-alt">Выбрать героя</span>
        )}
        <svg
          className={`w-4 h-4 transform transition hidden sm:block ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-dark-alt border border-alt rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
          {heroes.map((hero: Hero) => {
            const isActive = activeHero?.id === hero.id
            return (
              <button
                key={hero.id}
                onClick={() => {
                  setActiveHero(hero)
                  setOpen(false)
                }}
                className={`flex items-center gap-2 w-full px-3 py-2 text-left hover:bg-alt ${
                  isActive ? "bg-alt text-light" : "text-text-alt"
                }`}
              >
                <div className="w-8 h-8 rounded-md overflow-hidden bg-dark-alt">
                  {hero.avatar_url ? (
                    <img
                      src={hero.avatar_url}
                      alt={hero.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-xs text-gray-400 flex items-center justify-center h-full">
                      ?
                    </div>
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">{hero.name}</span>
                  <span className="text-xs text-gray-400">
                    {hero.heroclass}{" "}
                    {hero.subclass ? `– ${hero.subclass}` : ""}, lvl {hero.level}
                  </span>
                </div>
              </button>
            )
          })}

          {activeHero && (
            <button
              onClick={() => {
                clearActiveHero()
                setOpen(false)
              }}
              className="w-full px-3 py-2 text-left text-sm text-red-400 bg-dark-alt hover:bg-dark"
            >
              Выйти из персонажа
            </button>
          )}
        </div>
      )}
    </div>
  )
}
