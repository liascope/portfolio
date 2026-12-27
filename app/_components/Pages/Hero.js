'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function Hero() {
  const heroRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.2])
  const imageOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.1])

  return (
    <section id="top" ref={heroRef} className="relative flex min-h-screen items-center overflow-hidden">
      <motion.div
        style={{
          scale: imageScale,
          opacity: imageOpacity,
        }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src="/bg_1.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="border-x border-violet-800 object-contain object-center md:border-x-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black_15%,transparent_85%)]"
        />
      </motion.div>

      <motion.div
        style={{
          scale: imageScale,
          opacity: imageOpacity,
        }}
        className="mx-auto w-full max-w-7xl px-6"
      >
        <div className="max-w-5xl">
          <h1 className="text-4xl font-semibold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-6xl lg:text-8xl">
            Exploring ideas.
            <br />
            <span className="text-violet-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">Crafting experiences.</span>
          </h1>
        </div>

        <div className="mt-20 flex items-center gap-3 text-xs uppercase tracking-widest text-neutral-600">
          <span className="h-px w-10 bg-neutral-800" />
          Scroll to explore
        </div>
      </motion.div>
    </section>
  )
}
