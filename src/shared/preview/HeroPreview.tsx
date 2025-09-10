'use client'

import Image from 'next/image'
import { useHeroStore } from '@/app/(auth)/new/store/useCreateHeroStore'
import { useMemo } from 'react'

type HeroPreviewProps = {
  hero: {
    name?: string | null
    race?: string | null
    heroclass?: string | null
    subclass?: string | null
    level?: string | null
    avatar_url?: string | null
    avatar_file?: File | null
  }
}

export default function HeroPreview({ hero }: HeroPreviewProps) {
  const { hero: heroState } = useHeroStore()

  const avatarSrc = useMemo(() => {
    if (heroState.avatar_file) return URL.createObjectURL(heroState.avatar_file)
    if (hero.avatar_url) return hero.avatar_url
    return null
  }, [heroState.avatar_file, hero.avatar_url])

  return (
    <>
      <div className="flex items-center">
        <div className="w-28 h-28 rounded-lg overflow-hidden bg-dark-hover shadow-lg">
          {avatarSrc && (
            <Image
              src={avatarSrc}
              alt={hero.name ?? 'avatar'}
              width={112}
              height={112}
              className="object-cover w-full h-full"
            />
          )}
        </div>

        <div className="flex flex-col gap-2">
          <div className="rounded-r-lg bg-alt px-6 py-2 border-b border-t border-r border-alt">
            <h2 className="text-2xl font-bold text-center text-light tracking-wide drop-shadow-lg">
              {hero.name || '-'}
            </h2>
          </div>

          <span className="px-2.5 py-1 ml-2 w-fit uppercase rounded-md bg-accent text-light text-xs">
            Уровень: {hero.level || ' '}
          </span>
        </div>
      </div>

      <div className="flex justify-center gap-1">
        <span className="flex-1 px-2 py-1 text-xs uppercase tracking-wide rounded bg-dark-hover border border-alt text-text-alt whitespace-nowrap">
          {hero.race || 'Раса'}
        </span>

        <span className="flex-1 px-2 py-1 text-xs uppercase tracking-wide rounded bg-dark-hover border border-alt text-text-alt whitespace-nowrap">
          {hero.heroclass || 'Класс'}
        </span>

        <span className="flex-1 px-2 py-1 text-xs uppercase tracking-wide rounded bg-dark-hover border border-alt text-text-alt whitespace-nowrap">
          {hero.subclass || 'Подкласс'}
        </span>
      </div>
    </>
  )
}
