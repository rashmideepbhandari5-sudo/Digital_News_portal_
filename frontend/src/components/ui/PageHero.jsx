import Photo from "./Photo.jsx";

// Full-width page header with a real photo behind it.
// children: shown above the title (breadcrumb). stats: small facts shown below the description.
export default function PageHero({ image, fallback, eyebrow, title, description, children, stats = [], compact = false }) {
  return (
    <section className="relative isolate overflow-hidden border-b-4 border-accent bg-ink text-white">
      <Photo src={image} fallback={fallback} className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/80 to-ink/30" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/80 via-transparent to-ink/30" />

      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${compact ? "py-12 sm:py-16" : "py-16 sm:py-24"}`}>
        {children}
        {eyebrow && (
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent-soft ring-1 ring-white/20 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h1
          className={`mt-5 max-w-3xl font-extrabold leading-tight tracking-tight ${
            compact ? "text-3xl sm:text-4xl lg:text-5xl" : "text-4xl sm:text-5xl lg:text-6xl"
          }`}
        >
          {title}
        </h1>
        {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">{description}</p>}
        {stats.length > 0 && (
          <dl className="mt-8 flex flex-wrap gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white/10 px-5 py-3 ring-1 ring-white/15 backdrop-blur">
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-300">{s.label}</dt>
                <dd className="mt-0.5 text-2xl font-extrabold">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
