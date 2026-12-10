import { useState } from 'react'
import { contact, socials } from '../data/profile'

const FORM_URL = '' // paste your Formspree endpoint here, e.g. https://formspree.io/f/xxxxxxxx

export default function Contact() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.target),
      })
      if (!res.ok) throw new Error('failed')
      setStatus('sent')
      e.target.reset()
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full rounded-xl border border-line bg-layer-1 px-4 py-3 outline-none focus:border-amber'

  return (
    <section className="max-w-xl pt-6 pb-16">
      <p className="text-base text-amber">Chapter 4 · Contact</p>
      <h1 className="mt-3 font-serif text-5xl">Send a signal</h1>

      {contact.email && (
        <p className="mt-4 text-muted">
          Or write directly:{' '}
          <a className="text-amber underline" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </p>
      )}

      {FORM_URL && (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
          <label className="flex flex-col gap-2 text-sm">
            Name
            <input name="name" required className={field} />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Email
            <input name="email" type="email" required className={field} />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Message
            <textarea name="message" rows="5" required className={field} />
          </label>
          <button
            disabled={status === 'sending'}
            className="rounded-xl bg-amber px-6 py-3.5 font-semibold text-ink disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p role="status" className="text-sm text-muted">
            {status === 'sent' && 'Thank you, your message is on its way.'}
            {status === 'error' && 'Something went wrong. Please email me directly.'}
          </p>
        </form>
      )}

      {socials.some((s) => s.url) && (
        <div className="mt-10">
          <h2 className="font-serif text-2xl">Find me online</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {socials
              .filter((s) => s.url)
              .map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-xl border border-line bg-layer-1 px-5 py-3
                      transition duration-300 hover:-translate-y-0.5 hover:border-amber hover:text-amber"
                  >
                    {s.label}
                    <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
      )}
    </section>
  )
}