import React from "react"

const Hero = () => {
  return (
    <section className="h-full w-screen bg-dark-alt min-h-screen back-vector flex items-center justify-center">
      <div className="flex flex-col items-center justify-center h-full">
        <h1 className="text-[90px] leading-[90px] uppercase font-extrabold">Create</h1>
        <h1 className="text-[153px] leading-[93px] uppercase font-extrabold bg-red-500">
          Hero
        </h1>

        <div className="flex">
        <div className="mt-12 flex flex-col items-center gap-6 max-w-xl w-full px-4">
          <p className="text-xl text-text-alt text-center">
            Создай своего персонажа!
          </p>

          <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-lg border border-alt">
            <video
              src="/videos/create-hero.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-6 max-w-xl w-full px-4">
          <p className="text-xl text-text-alt text-center">
            Удобный интерфейс и режим edit!
          </p>

          <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-lg border border-alt">
            <video
              src="/videos/hero-edit.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
