import { Link } from "react-router-dom";
import { ArrowRightIcon } from "../ui/icons.jsx";

export default function SectionHeader({ title, eyebrow, to, linkLabel = "View all" }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>}
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{title}</h2>
      </div>
      {to && (
        <Link
          to={to}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent"
        >
          {linkLabel}
          <ArrowRightIcon />
        </Link>
      )}
    </div>
  );
}
