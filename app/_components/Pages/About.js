import Image from 'next/image'
import ActionLink from '../ActionLink'
import Link from 'next/link'
import { gitHubLink } from '@/app/_lib/config'
export default function About() {
  return (
    <section id="about" className="scroll-mt-28 flex">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">01 — About</p>
          <div className="relative my-10 w-full max-w-[260px] lg:max-w-[320px]">
            <div className="absolute -inset-3 rounded-full border border-violet-800/80" />

            <div className="relative aspect-[1/1] saturate-83 overflow-hidden rounded-full border border-violet-800 bg-neutral-900 ">
              <Image
                src="/liascope-photo.jpeg"
                alt="Portrait"
                fill
                priority
                sizes="(max-width: 1024px) 260px, 320px"
                className="object-cover object-center"
              />
            </div>
          </div>
          <div className="max-w-4xl">
            <div className="mt-10 flex flex-wrap gap-3">
              <ActionLink href="#projects">View projects</ActionLink>

              <ActionLink href="#contact" variant="secondary">
                Get in touch
              </ActionLink>
            </div>
          </div>
        </div>

        <div className="space-y-6 text-base leading-8 text-neutral-400 sm:text-lg">
          <p>
            I'm a self-taught developer specializing in frontend development with a focus on React. I like taking an idea and turning it into
            something real — from the first lines of code to a finished application.
          </p>
          <p>
            Beyond frontend development, I'm particularly interested in artificial intelligence and how AI can be integrated into web applications to
            create more useful and interactive experiences. This curiosity led me to build an AI-powered chat feature into my astrology app, where
            users can explore personalized interpretations through an interactive conversation.
          </p>
          <p>
            I enjoy learning by building, experimenting with new technologies, and constantly finding ways to improve my work. For me, development is
            as much about curiosity and problem-solving as it is about writing code.
          </p>
          <p>
            Outside of coding, I spend my time gaming online, working out at the gym, or playing football. Team sports have always appealed to me
            because of the energy, teamwork, and shared goals.
          </p>{' '}
          <p className="mt-4 text-sm text-neutral-500">
            You can find my work under{' '}
            <Link
              href={gitHubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-violet-500 transition hover:text-violet-400"
            >
              Liascope
            </Link>{' '}
            on GitHub.
          </p>
        </div>
      </div>
    </section>
  )
}
