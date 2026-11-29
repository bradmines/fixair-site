import { PHONE, PHONE_HREF } from '../constants'

// Building blocks for the short, scannable page layout used by the newer
// location pages: an at-a-glance facts card, short bullet sections, an
// optional collapsed long-form guide, and a call/quote band.

const Check = () => (
  <svg className="w-4 h-4 text-brand-orange flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 10.7a1 1 0 011.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
  </svg>
)

export function GlanceCard({ title, rows }) {
  return (
    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-7 md:p-8 shadow-2xl">
      <div className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-5">{title}</div>
      <dl className="space-y-4 text-white">
        {[{ label: 'Call Tom directly', value: PHONE, href: PHONE_HREF }, ...rows].map(row => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0"
          >
            <dt className="text-sm text-blue-200 flex-shrink-0">{row.label}</dt>
            <dd className="text-sm font-bold text-white text-right">
              {row.href ? (
                <a href={row.href} className="text-brand-orange hover:underline">{row.value}</a>
              ) : (
                row.value
              )}
            </dd>
          </div>
        ))}
      </dl>
      <a href="#contact" className="btn-primary w-full mt-6 py-3">
        Request a free quote
      </a>
    </div>
  )
}

export function SectionCards({ sections }) {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {sections.map(s => (
        <div key={s.heading} className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
          <h2 className="text-lg md:text-xl font-extrabold text-brand-blue leading-snug">{s.heading}</h2>
          {s.text && <p className="mt-2 text-gray-600 leading-relaxed">{s.text}</p>}
          {s.bullets && (
            <ul className="mt-3 space-y-2">
              {s.bullets.map(b => (
                <li key={b} className="flex items-start gap-2.5 text-gray-700 text-[15px] leading-relaxed">
                  <Check />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  )
}

export function MoreDetail({ label, paragraphs }) {
  const items = (paragraphs || []).filter(Boolean)
  if (!items.length) return null
  return (
    <details className="group mt-8 border border-gray-200 rounded-2xl px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-brand-blue">
        {label}
        <svg
          className="w-5 h-5 flex-shrink-0 text-brand-orange transition-transform group-open:rotate-45"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </summary>
      <div className="mt-4 space-y-4">
        {items.map((p, i) => (
          <p key={i} className="text-gray-600 leading-relaxed">{p}</p>
        ))}
      </div>
    </details>
  )
}

export function CallBand({ heading }) {
  return (
    <div className="mt-10 rounded-2xl bg-brand-blue px-6 py-7 md:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
      <div>
        <div className="text-white text-xl font-extrabold leading-snug">{heading}</div>
        <div className="text-blue-100 text-sm mt-1">You talk to Tom, the owner, and he does the work himself.</div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
        <a href={PHONE_HREF} className="btn-primary px-6 py-3">Call Tom: {PHONE}</a>
        <a href="#contact" className="btn-secondary px-6 py-3 border-white/40 bg-white/10 text-white hover:bg-white/20">
          Get a Free Quote
        </a>
      </div>
    </div>
  )
}
