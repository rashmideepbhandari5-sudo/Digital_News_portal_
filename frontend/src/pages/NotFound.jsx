import { Link } from "react-router-dom";
import { buttonClasses } from "../lib/styles.js";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:py-32">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">Error 404</p>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Page not found</h1>
      <p className="mt-4 text-lg text-ink-soft">
        The page you are looking for may have moved, or the story has been removed.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className={buttonClasses("dark")}>
          Back to home
        </Link>
        <Link to="/category/politics" className={buttonClasses("outline")}>
          Browse politics
        </Link>
      </div>
    </div>
  );
}
