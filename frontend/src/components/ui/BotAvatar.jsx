// The Agent's face: a small friendly robot drawn as SVG, so there is no image file to load.
export default function BotAvatar({ className = "h-10 w-10" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#dc2626" />
      <line x1="24" y1="8" x2="24" y2="13" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="7" r="2.5" fill="#fca5a5" />
      <rect x="5" y="20" width="4" height="9" rx="2" fill="#fca5a5" />
      <rect x="39" y="20" width="4" height="9" rx="2" fill="#fca5a5" />
      <rect x="10" y="13" width="28" height="23" rx="8" fill="#fff" />
      <circle cx="19" cy="23" r="3.2" fill="#0f172a" />
      <circle cx="29" cy="23" r="3.2" fill="#0f172a" />
      <circle cx="20" cy="22" r="1" fill="#fff" />
      <circle cx="30" cy="22" r="1" fill="#fff" />
      <path d="M19 29.5c1.4 1.3 3.2 2 5 2s3.6-.7 5-2" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 41h14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}
