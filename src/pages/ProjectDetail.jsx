import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import NotFound from './NotFound'

const delay = (ms) => ({ animationDelay: `${ms}ms` })

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) return <NotFound />

  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  const steps = p.story ?? []
  const hasLinks = Boolean(p.demo || p.repo)
  const total = steps.length + (hasLinks ? 1 : 0)

  return (
    <article className="pt-8 pb-20">
      <Link
        to="/projects"
        className="animate-rise group inline-block text-sm text-amber"
      >
        <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span>{' '}
        All projects
      </Link>

      <h1 style={delay(100)} className="animate-rise mt-6 font-serif text-5xl md:text-6xl">
        {p.title}
      </h1>

      {p.hook && (
        <p style={delay(200)} className="animate-rise mt-4 max-w-2xl text-xl leading-relaxed text-muted">
          {p.hook}
        </p>
      )}

      {p.role && (
        <p style={delay(250)} className="animate-rise mt-3 text-muted">
          {p.role}
        </p>
      )}

      {p.stack?.length > 0 && (
        <ul style={delay(300)} className="animate-rise mt-6 flex flex-wrap gap-2 text-sm">
          {p.stack.map((t) => (
            <li key={t} className="rounded-full border border-line bg-layer-2 px-3.5 py-1.5">
              {t}
            </li>
          ))}
        </ul>
      )}

      {total > 0 && (
        <ol className="mt-12">
          {steps.map((s, i) => (
            <li key={s.title} style={delay(350 + i * 120)} className="animate-rise flex gap-5">
              <div className="flex flex-col items-center">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-amber font-medium text-ink">
                  {i + 1}
                </span>
                {i < total - 1 && <span className="my-2 w-px flex-1 bg-line" />}
              </div>
              <div className={i < total - 1 ? 'pb-10' : ''}>
                <h2 className="font-serif text-2xl">{s.title}</h2>
                <p className="mt-2 max-w-2xl text-lg leading-8 text-text/80">{s.text}</p>
              </div>
            </li>
          ))}

          {hasLinks && (
            <li style={delay(350 + steps.length * 120)} className="animate-rise flex gap-5">
              <div className="flex flex-col items-center">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-amber font-medium text-ink">
                  {steps.length + 1}
                </span>
              </div>
              <div>
                <h2 className="font-serif text-2xl">Try it</h2>
                <div className="mt-3 flex flex-wrap gap-3">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl bg-amber px-6 py-3 font-semibold text-ink transition duration-300
                        hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,185,76,0.3)]"
                    >
                      Open live app
                    </a>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl border border-line px-6 py-3 transition duration-300
                        hover:border-amber hover:text-amber"
                    >
                      View code on GitHub
                    </a>
                  )}
                </div>
              </div>
            </li>
          )}
        </ol>
      )}

      <Link
        to={`/projects/${next.slug}`}
        className="mt-14 inline-block rounded-xl border border-line px-6 py-3 transition duration-300
          hover:border-amber hover:text-amber"
      >
        Next project: {next.title} →
      </Link>
    </article>
  )
}