import { useRef, useState } from 'react'

function SurfaceSketch() {
  return (
    <div aria-hidden="true" className="mt-2 flex h-5 items-center gap-2">
      <span className="bar-pulse h-2 w-20 rounded bg-[#4a5382]" />
      <span className="bar-pulse h-2 w-12 rounded bg-[#4a5382]" style={{ animationDelay: '300ms' }} />
      <span className="pill-pulse h-4 w-12 rounded-full bg-amber" />
    </div>
  )
}

function ProjectCards() {
  return (
    <div aria-hidden="true" className="mt-2 flex h-5 items-center gap-2">
      {[0, 500, 1000].map((d) => (
        <span
          key={d}
          className="card-rise h-5 w-11 rounded-md border border-[#4a5382] bg-line"
          style={{ animationDelay: `${d}ms` }}
        />
      ))}
    </div>
  )
}

function CodeLine() {
  return (
    <div aria-hidden="true" className="mt-2 flex h-5 items-center text-xs">
      <span className="code-type text-text">GET /projects</span>
      <span className="ok-fade ml-2 text-amber">200 OK</span>
    </div>
  )
}

function CoreDiagram() {
  return (
    <svg viewBox="0 0 300 120" aria-hidden="true" className="mx-auto mt-1 w-full max-w-[300px]">
      <path className="flow-line" d="M78 52 H128" />
      <path className="flow-line" d="M222 52 H172" />

      <circle className="db-ring" cx="150" cy="52" r="22" />
      <circle className="db-ring" cx="150" cy="52" r="22" style={{ animationDelay: '0.9s' }} />
      <circle className="db-ring" cx="150" cy="52" r="22" style={{ animationDelay: '1.8s' }} />

      <path d="M132 42v22c0 4 8 7 18 7s18-3 18-7V42" fill="#10131f" />
      <ellipse cx="150" cy="42" rx="18" ry="7" fill="#10131f" stroke="#f5b94c" strokeWidth="1.2" />
      <path d="M132 53c0 4 8 7 18 7s18-3 18-7" fill="none" stroke="#f5b94c" strokeWidth="1.5" />
      <text x="150" y="90" textAnchor="middle" fontSize="12" fill="#10131f">Database</text>

      <path
        d="M20 52C20 40 36 40 46 52C56 64 72 64 72 52C72 40 56 40 46 52C36 64 20 64 20 52Z"
        fill="none" stroke="#10131f" strokeWidth="4" strokeLinecap="round"
      />
      <path d="M29 52h8M33 48v8M55 52h8" stroke="#10131f" strokeWidth="1.8" strokeLinecap="round" />
      <text x="46" y="90" textAnchor="middle" fontSize="12" fill="#10131f">Arduino</text>

      <rect x="228" y="30" width="54" height="16" rx="3" fill="none" stroke="#10131f" strokeWidth="2" />
      <rect x="228" y="50" width="54" height="16" rx="3" fill="none" stroke="#10131f" strokeWidth="2" />
      <circle cx="238" cy="38" r="2" fill="#10131f" />
      <circle cx="238" cy="58" r="2" fill="#10131f" />
      <path d="M250 38h24M250 58h24" stroke="#10131f" strokeWidth="2" strokeLinecap="round" />
      <text x="255" y="90" textAnchor="middle" fontSize="12" fill="#10131f">API</text>
    </svg>
  )
}

const layers = [
  { label: 'LAYER 01 · SURFACE', box: 'left-0 top-0 bg-layer-1 border-line text-muted', content: <SurfaceSketch /> },
  { label: 'LAYER 02 · PROJECTS', box: 'left-[30px] top-[70px] bg-layer-2 border-line text-text/80', content: <ProjectCards /> },
  { label: 'LAYER 03 · CRAFT', box: 'left-[60px] top-[140px] bg-layer-3 border-[#4a5382] text-text/90', content: <CodeLine /> },
  { label: 'LAYER 04 · THE CORE', box: 'left-[90px] top-[210px] bg-amber border-amber text-ink font-medium', content: <CoreDiagram /> },
]

export default function LayerStack() {
  const [spread, setSpread] = useState(false)
  const tilt = useRef(null)
  const lastPointer = useRef('mouse')

  function handleMove(e) {
    if (e.pointerType !== 'mouse' || !tilt.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    tilt.current.style.transform =
      `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`
  }

  function reset() {
    if (tilt.current) tilt.current.style.transform = ''
  }

  return (
    <div className="h-75 w-75 sm:h-110 sm:w-110">
      <div className="origin-top-left scale-[0.68] sm:scale-100">
        <div
          className="relative h-110 w-110"
          onPointerDown={(e) => { lastPointer.current = e.pointerType }}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setSpread(true)}
          onPointerLeave={(e) => { if (e.pointerType === 'mouse') setSpread(false); reset() }}
          onPointerMove={handleMove}
          onClick={() => lastPointer.current !== 'mouse' && setSpread((s) => !s)}
        >
          <div className="absolute inset-0 animate-float">
            <div ref={tilt} className="absolute inset-0 transition-transform duration-200 ease-out">
              {layers.map((l, i) => (
                <div
                  key={l.label}
                  style={{
                    translate: `0 ${spread ? i * 14 : 0}px`,
                    animationDelay: `${300 + i * 150}ms`,
                  }}
                  className={`absolute h-50 w-85 animate-rise overflow-hidden rounded-2xl border p-4.5 font-mono text-xs
                    transition-transform duration-500 ease-out ${l.box}`}
                >
                  {l.label}
                  {l.content}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}