import { Link } from "react-router-dom";
import { CATEGORIES } from "../../data/news";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-ink text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="md:col-span-2 lg:col-span-1">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-sm font-extrabold text-white">
              DN
            </span>
            <span className="text-base font-extrabold text-white">Digital News Portal</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Clear, reliable reporting on the stories that matter, across sports, politics, economy and community life.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Sections</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/category/${c.slug}`} className="transition hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Stories</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/write" className="transition hover:text-white">
                Write a story
              </Link>
            </li>
            <li>
              <Link to="/manage" className="transition hover:text-white">
                Manage stories
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/terms" className="transition hover:text-white">
                Terms &amp; conditions
              </Link>
            </li>
            <li>
              <a href="mailto:hello@example.com" className="transition hover:text-white">
                Contact us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} Digital News Portal. All rights reserved.</p>
          <p>Sample content for demonstration.</p>
        </div>
      </div>
    </footer>
  );
}
