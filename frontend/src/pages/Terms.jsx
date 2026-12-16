const SECTIONS = [
  {
    title: "1. Acceptance of terms",
    body: "By using the Digital News Portal, you agree to these terms. If you do not agree, please stop using the site.",
  },
  {
    title: "2. Use of content",
    body: "Articles, images and graphics are for personal, non-commercial reading. You may share links to stories, but please do not republish full articles without permission.",
  },
  {
    title: "3. Your stories",
    body: "You are responsible for the stories you publish. Do not post content you do not have the right to share.",
  },
  {
    title: "4. News assistant",
    body: "The news assistant answers questions using the stories on this site. Its answers are summaries, not professional advice, and may not include the most recent updates.",
  },
  {
    title: "5. Changes",
    body: "We may update these terms from time to time. Continued use of the site after changes means you accept the revised terms.",
  },
];

export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">Legal</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink">Terms &amp; conditions</h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: December 10, 2026</p>

      <div className="mt-10 space-y-8">
        {SECTIONS.map((s) => (
          <section key={s.title}>
            <h2 className="text-xl font-bold text-ink">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
