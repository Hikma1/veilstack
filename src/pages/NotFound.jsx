import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[60vh] flex-col items-start justify-center overflow-hidden py-16">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 select-none font-serif text-[200px] leading-none text-layer-1 md:text-[320px]"
      >
        404
      </p>

      <div className="relative">
        <p className="animate-rise font-mono text-sm text-amber">LAYER NOT FOUND</p>
        <h1
          style={{ animationDelay: '120ms' }}
          className="animate-rise mt-3 font-serif text-5xl md:text-6xl"
        >
          This page is <em className="text-amber">hidden</em>
        </h1>
        <p
          lang="ar"
          dir="rtl"
          style={{ animationDelay: '200ms' }}
          className="animate-rise mt-4 text-left font-arabic text-3xl text-muted"
        >
          الصفحة غير موجودة
        </p>
        <Link
          to="/"
          style={{ animationDelay: '300ms' }}
          className="animate-rise group mt-8 inline-block rounded-xl bg-amber px-6 py-3.5 font-semibold text-ink
            transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(245,185,76,0.3)]"
        >
          <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span>{' '}
          Back to the surface
        </Link>
      </div>
    </section>
  )
}