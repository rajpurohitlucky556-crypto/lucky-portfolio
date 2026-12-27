import { journey } from '../data/portfolio'

export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-16" aria-label="My journey">
      <div className="reveal mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <span className="section-kicker">Journey</span>
        <h2 className="section-heading">How I got here</h2>

        <ol className="relative mt-12 space-y-10 border-l-2 border-charcoal-600 pl-8">
          {journey.map((step, index) => (
            <li key={step.title} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                  index === journey.length - 1
                    ? 'border-accent bg-accent'
                    : 'border-charcoal-600 bg-charcoal-900'
                }`}
              />
              <h3 className="font-sans text-lg font-semibold text-offwhite">
                {step.title}
                {index === journey.length - 1 && (
                  <span className="ml-3 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                    Now
                  </span>
                )}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-offwhite-dim sm:text-base">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
