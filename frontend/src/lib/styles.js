const BASE =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS = {
  primary: "bg-accent text-white shadow-sm hover:bg-accent-dark",
  dark: "bg-ink text-white hover:bg-slate-800",
  outline: "border border-slate-300 bg-white text-ink hover:border-ink",
  ghost: "text-ink hover:bg-slate-100",
  light: "bg-white text-ink shadow-sm hover:bg-slate-100",
  onDark: "border border-white/30 text-white hover:bg-white/10",
};

// Shared button look for <Link> and <button> elements.
export function buttonClasses(variant = "primary", extra = "") {
  return [BASE, VARIANTS[variant], extra].join(" ");
}
