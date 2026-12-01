import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'

const layerInfo = [
  ['surface', 'LAYER 01 · THE SURFACE', 'What it does, and who it is for', 'bg-layer-1'],
  ['mechanism', 'LAYER 02 · THE MECHANISM', 'How it works under the hood', 'bg-layer-2'],
  ['core', 'LAYER 03 · THE CORE', 'What went wrong, and what I learned', 'bg-layer-3'],
]

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) return <NotFound />

  const p = projects[index]
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="pt-8 pb-20">
      <Link
        to="/projects"
        className="animate-rise group inline-block font-mono text-xs text-amber"
      >
        <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span>{' '}
        ALL CHAPTERS
      </Link>
      <h1
        style={{ animationDelay: '100ms' }}
        className="animate-rise mt-6 font-serif text-5xl md:text-6xl"
      >
        {p.title}
      </h1>
      <p
        style={{ animationDelay: '200ms' }}
        className="animate-rise mt-4 max-w-xl text-lg leading-relaxed text-muted"
      >
        {p.hook}
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_300px]">
        <div className="flex flex-col gap-3">
          {layerInfo.map(([key, label, question, bg], i) => (
            <Reveal key={key} delay={i * 100}>
              <details
                className={`group rounded-2xl border border-line ${bg} p-5 transition-colors
                  hover:border-amber/40 open:border-amber/60`}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between">
                  <span>
                    <span className="block font-mono text-xs text-amber">{label}</span>
                    <span className="mt-1 block text-lg">{question}</span>
                  </span>
                  <span className="text-xl text-amber transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 leading-relaxed text-muted">{p.layers[key]}</p>
              </details>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <aside className="flex flex-col gap-5">
            <div className="border-t border-line pt-3">
              <p className="font-mono text-xs text-muted">ROLE</p>
              <p className="mt-1">{p.role}</p>
            </div>
            <div className="border-t border-line pt-3">
              <p className="font-mono text-xs text-muted">STACK</p>
              <p className="mt-1">{p.stack.join(' · ')}</p>
            </div>
            <div className="border-t border-line pt-3">
              <p className="font-mono text-xs text-muted">RESULT</p>
              <p className="mt-1">{p.result}</p>
            </div>
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-amber px-5 py-3 text-center font-semibold text-ink transition duration-300
                  hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,185,76,0.3)]"
              >
                View source on GitHub
              </a>
            )}
            <Link
              to={`/projects/${next.slug}`}
              className="rounded-xl border border-line px-5 py-3 text-center transition duration-300
                hover:border-amber hover:text-amber"
            >
              Next chapter →
            </Link>
          </aside>
        </Reveal>
      </div>
    </article>
  )
}