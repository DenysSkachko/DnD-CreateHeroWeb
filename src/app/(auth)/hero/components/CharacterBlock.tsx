import { useActiveHero } from '@/context/ActiveHeroContext'
import { useFetchCharacter } from '@/queries/useFetchCharacter'
import { useCharacterStore } from '@/store/useCharacterStore'
import CombatPreview from '@/shared/preview/CombatPreview'
import StatsPreview from '@/shared/preview/StatsPreview'
import SkillsPreview from '@/shared/preview/SkillsPreview'
import HeroPreview from '@/shared/preview/HeroPreview'

export default function CharacterBlock() {
  const { activeHero } = useActiveHero()
  const { hero, stats, combat, skills, savingThrows } = useCharacterStore()

  useFetchCharacter(activeHero?.id ?? '')

  if (!activeHero)
    return <div className="p-6 text-center text-gray-400">Сначала выберите героя</div>

  return (
    <>
      <div className="flex gap-6 flex-col md:flex-row w-full justify-center items-center">
        <div className="flex flex-col gap-4 w-full xl:w-90 max-w-130">
          <HeroPreview hero={hero} />
          <CombatPreview combat={combat} />
          <StatsPreview stats={stats} savingThrows={savingThrows} />
        </div>
        <SkillsPreview stats={stats} skills={skills} />
      </div>
    </>
  )
}
