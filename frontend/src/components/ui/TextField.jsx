import { useState } from "react";
import { Icon } from "./icons.jsx";

// Label + input + error message used by the account pages. Password fields get a show/hide button.
export default function TextField({ id, label, error, hint, type = "text", ...props }) {
  const [shown, setShown] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type={isPassword && shown ? "text" : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-ink outline-none transition focus:bg-white focus:ring-4 ${
            isPassword ? "pr-12" : ""
          } ${error ? "border-accent focus:ring-red-100" : "border-slate-300 focus:border-ink focus:ring-slate-200"}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShown(!shown)}
            aria-label={shown ? "Hide password" : "Show password"}
            aria-pressed={shown}
            className={`absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 hover:text-ink ${
              shown ? "text-ink" : "text-slate-400"
            }`}
          >
            <Icon name="eye" size={20} />
          </button>
        )}
      </div>
      {hint && !error && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-accent-dark">
          {error}
        </p>
      )}
    </div>
  );
}
