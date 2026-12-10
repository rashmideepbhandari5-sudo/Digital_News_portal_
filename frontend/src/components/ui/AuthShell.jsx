import { Link } from "react-router-dom";
import { photoUrl } from "../../lib/images.js";
import BotAvatar from "./BotAvatar.jsx";
import Photo from "./Photo.jsx";
import { Icon } from "./icons.jsx";

const POINTS = [
  "Publish your stories the moment you submit them",
  "Edit or delete your stories any time",
  "Follow sports, politics, economy and social news",
];

function Brand({ light = false }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-sm font-extrabold text-white">DN</span>
      <span className={`text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Digital News <span className="text-accent">Portal</span>
      </span>
    </Link>
  );
}

// Split screen used by the sign in, register and forgot password pages.
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="-mb-16 grid min-h-[calc(100vh-4rem)] lg:grid-cols-[1.1fr_1fr]">
      <aside className="relative isolate hidden overflow-hidden bg-ink text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <Photo
          src={photoUrl("1529107386315-e1a2ed48a620")}
          fallback="linear-gradient(135deg,#0f172a,#334155)"
          className="absolute inset-0 -z-10"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/80 to-ink/50" />

        <Brand light />

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-soft">Your newsroom</p>
          <h2 className="mt-4 max-w-md text-4xl font-extrabold leading-tight xl:text-5xl">
            Read what matters. Write what you know.
          </h2>
          <ul className="mt-8 space-y-4">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-slate-200">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-white">
                  <Icon name="check" size={14} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-start gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
            <BotAvatar className="h-12 w-12 shrink-0" />
            <div>
              <p className="flex items-center gap-2 text-sm font-bold">
                Agent
                <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-xs font-semibold text-emerald-300">Online</span>
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                Hi! Ask me for the latest headlines or stories from any section.
              </p>
            </div>
          </div>
          <p className="mt-5 text-sm text-slate-400">Stories from across the country, in one place.</p>
        </div>
      </aside>

      <div className="flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Brand />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h1>
          <p className="mt-2 text-ink-soft">{subtitle}</p>
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/70 ring-1 ring-slate-200 sm:p-8">
            {children}
          </div>
          {footer && <p className="mt-6 text-center text-sm text-ink-soft">{footer}</p>}
        </div>
      </div>
    </div>
  );
}
