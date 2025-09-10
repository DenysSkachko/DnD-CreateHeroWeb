"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from "react"
import type { Hero } from "@/queries/useHeroes"

interface ActiveHeroContextType {
  activeHero: Hero | null
  setActiveHero: (hero: Hero | null) => void
  clearActiveHero: () => void
}

const ActiveHeroContext = createContext<ActiveHeroContextType | undefined>(undefined)

export const ActiveHeroProvider = ({ children }: { children: ReactNode }) => {
  const [activeHero, setActiveHeroState] = useState<Hero | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem("activeHero")
    if (stored) {
      try {
        setActiveHeroState(JSON.parse(stored))
      } catch (e) {
        console.error("Ошибка чтения activeHero:", e)
      }
    }
  }, [])

  const setActiveHero = (hero: Hero | null) => {
    setActiveHeroState(hero)
    if (hero) {
      localStorage.setItem("activeHero", JSON.stringify(hero))
    } else {
      localStorage.removeItem("activeHero")
    }
  }

  const clearActiveHero = () => setActiveHero(null)

  return (
    <ActiveHeroContext.Provider value={{ activeHero, setActiveHero, clearActiveHero }}>
      {children}
    </ActiveHeroContext.Provider>
  )
}

export const useActiveHero = () => {
  const context = useContext(ActiveHeroContext)
  if (!context) throw new Error("useActiveHero must be used within ActiveHeroProvider")
  return context
}
