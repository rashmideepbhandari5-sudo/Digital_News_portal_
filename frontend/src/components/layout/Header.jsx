import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CATEGORIES } from "../../data/news";
import { signOut, useUser } from "../../lib/session.js";
import { buttonClasses } from "../../lib/styles.js";
import { Icon } from "../ui/icons.jsx";

function navClass({ isActive }) {
  return `text-sm font-medium transition ${isActive ? "text-accent" : "text-ink-soft hover:text-ink"}`;
}

const ITEM =
  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-slate-100";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = useUser();

  function closeMenu() {
    setMobileOpen(false);
  }

  function logout() {
    signOut();
    closeMenu();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" onClick={closeMenu} className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-sm font-extrabold text-white">
            DN
          </span>
          <span className="text-base font-extrabold tracking-tight text-ink sm:text-lg">
            Digital News <span className="text-accent">Portal</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/news" className={navClass}>
            All news
          </NavLink>
          {CATEGORIES.map((c) => (
            <NavLink key={c.slug} to={`/category/${c.slug}`} className={navClass}>
              {c.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link to="/manage" className={buttonClasses("ghost")}>
            Manage
          </Link>
          {user ? (
            <>
              <span className="max-w-32 truncate text-sm font-medium text-ink-soft">Hi, {user.name}</span>
              <button type="button" onClick={logout} className={buttonClasses("outline", "px-4 py-2")}>
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className={buttonClasses("outline", "px-4 py-2")}>
              Sign in
            </Link>
          )}
          <Link to="/write" className={buttonClasses("primary", "px-4 py-2")}>
            <Icon name="plus" size={16} />
            Write a story
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-lg text-ink hover:bg-slate-100 xl:hidden"
        >
          <Icon name={mobileOpen ? "close" : "menu"} />
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white xl:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            <NavLink to="/" end onClick={closeMenu} className={ITEM}>
              Home
            </NavLink>
            <NavLink to="/news" onClick={closeMenu} className={ITEM}>
              All news
            </NavLink>
            {CATEGORIES.map((c) => (
              <NavLink key={c.slug} to={`/category/${c.slug}`} onClick={closeMenu} className={ITEM}>
                {c.name}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-4">
              <Link to="/write" onClick={closeMenu} className={buttonClasses("primary")}>
                <Icon name="plus" size={16} /> Write a story
              </Link>
              <Link to="/manage" onClick={closeMenu} className={buttonClasses("outline")}>
                Manage stories
              </Link>
              {user ? (
                <button type="button" onClick={logout} className={buttonClasses("ghost")}>
                  Log out ({user.name})
                </button>
              ) : (
                <Link to="/login" onClick={closeMenu} className={buttonClasses("ghost")}>
                  Sign in
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
