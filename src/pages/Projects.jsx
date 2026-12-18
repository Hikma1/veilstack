import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import Reveal from '../components/Reveal'
import SpotlightCard from '../components/SpotlightCard'

export default function Projects() {
  return (
        <section className="pt-10 pb-16">
      <p className="animate-rise font-mono text-amber text-sm">CHAPTER 01 · PROJECTS</p>
      <h1
        style={{ animationDelay: '120ms' }}
        className="animate-rise font-serif text-5xl md:text-6xl mt-3"
      >
        Layers of <em className="text-amber">work</em>
      </h1>
      <p
        style={{ animationDelay: '240ms' }}
        className="animate-rise mt-4 max-w-xl text-lg leading-relaxed text-muted"
      >
        Each project opens into three layers: what it does, how it works, and what I learned.
      </p>

      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => {
          const tags = (p.stack ?? []).filter((t) => !t.startsWith('const tags = p.stack ?? []'))
          return (
            <li key={p.slug}>
              <Reveal delay={i * 100} className="h-full">
                <SpotlightCard className="h-full hover:border-amber/50">
                  <Link
                    to={`/projects/${p.slug}`}
                    className="group/card relative flex h-full min-h-60 flex-col p-7"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute right-6 top-3 origin-top-right font-serif text-7xl text-layer-3
                        transition duration-500 group-hover/card:-translate-y-1 group-hover/card:scale-110
                        group-hover/card:text-amber/40"
                    >
                      0{i + 1}
                    </span>

                    <h2 className="pr-16 font-serif text-3xl leading-tight">{p.title}</h2>
                    <p className="mt-3 text-muted">{p.hook}</p>

                    {tags.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
                        {tags.map((t) => (
                          <li key={t} className="rounded-full border border-line bg-layer-2 px-3 py-1">
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}

                    <span className="mt-auto pt-6 font-mono text-xs text-amber">
                      Open the layers{' '}
                      <span className="inline-block transition-transform duration-300 group-hover/card:translate-x-1">
                        →
                      </span>
                    </span>
                  </Link>
                </SpotlightCard>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}