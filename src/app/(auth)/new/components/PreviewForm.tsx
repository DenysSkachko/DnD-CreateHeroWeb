'use client'

import HeroPreview from '@/shared/preview/HeroPreview'
import { useHeroStore } from '../store/useCreateHeroStore'
import SkillsPreview from '@/shared/preview/SkillsPreview'
import CombatPreview from '@/shared/preview/CombatPreview'
import StatsPreview from '@/shared/preview/StatsPreview'
import { useCombatStore } from '../store/useCreateCombatStore'
import { useStatsStore } from '../store/useCreateStatsStore'
import { useSkillsStore } from '../store/useCreateSkillsStore'
import { useSavingThrowsStore } from '../store/useCreateSavingThrowStore'

export default function PreviewForm() {
  const { hero } = useHeroStore()
  const { combat } = useCombatStore()
  const { stats } = useStatsStore()
  const { skills } = useSkillsStore()
  const { savingThrows } = useSavingThrowsStore()

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-center justify-center">
      <div className="flex flex-col gap-4 w-full xl:w-90 max-w-130">
        <HeroPreview hero={hero} />
        <CombatPreview combat={combat} />
        <StatsPreview stats={stats} savingThrows={savingThrows} />
      </div>
      <SkillsPreview stats={stats} skills={skills} />
    </div>
  )
}
