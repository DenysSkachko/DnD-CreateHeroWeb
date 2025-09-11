'use client'

import { useRef } from 'react'
import CreateForm from './components/CreateForm'
import PreviewForm from '@/app/(auth)/new/components/PreviewForm'
import { useParallaxMouse } from '@/hooks/useParallax'

export default function NewPage() {
  const bgRef = useRef<HTMLDivElement>(null)

  useParallaxMouse(bgRef)

  return (
    <div className="relative w-full min-h-screen pt-15 overflow-hidden ">
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full -z-10 bg-cover bg-center bg-alt"
        style={{ backgroundImage: "url('/Vector.png')" }}
      />
      <div className="flex flex-col xl:flex-row p-4 sm:p-6 gap-6 justify-center relative z-10">
        <CreateForm />
        <PreviewForm />
      </div>
    </div>
  )
}
