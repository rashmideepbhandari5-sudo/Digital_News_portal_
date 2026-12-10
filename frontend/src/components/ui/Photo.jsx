import { useState } from "react";

// A real photo that falls back to the section colour if it fails to load.
export default function Photo({ src, alt = "", fallback, className = "", children }) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;
  // "relative" and "absolute" clash in Tailwind (relative wins), which collapsed
  // hero photos to zero height. Only add "relative" when the caller didn't position it.
  const position = /\b(absolute|fixed|sticky)\b/.test(className) ? "" : "relative";

  return (
    <div className={`overflow-hidden ${position} ${className}`} style={!showImage ? { background: fallback } : undefined}>
      {showImage && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {children}
    </div>
  );
}
