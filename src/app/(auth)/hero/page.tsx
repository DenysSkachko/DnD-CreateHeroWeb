'use client'

import CharacterBlock from './components/CharacterBlock'

export default function EditPage() {
  return (
    <div className="bg-dark-alt w-full h-full min-h-screen back-vector pt-15">
      <div className="flex p-6 gap-6 justify-center">
        <CharacterBlock />
      </div>
    </div>
  )
}
