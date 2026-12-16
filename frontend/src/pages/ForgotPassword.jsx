import { useState } from "react";
import { Link } from "react-router-dom";
import AuthShell from "../components/ui/AuthShell.jsx";
import TextField from "../components/ui/TextField.jsx";
import { hasAccount, resetPassword } from "../lib/session.js";
import { buttonClasses } from "../lib/styles.js";

// Demo mode: there is no mail server, so the reset code is shown on screen instead of emailed.
export default function ForgotPassword() {
  const [step, setStep] = useState("email"); // email -> code -> done
  const [email, setEmail] = useState("");
  const [sentCode, setSentCode] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function sendCode(e) {
    e.preventDefault();
    if (!hasAccount(email)) {
      setError("No account uses this email.");
      return;
    }
    setSentCode(String(Math.floor(100000 + Math.random() * 900000)));
    setError("");
    setStep("code");
  }

  async function reset(e) {
    e.preventDefault();
    if (code.trim() !== sentCode) return setError("That code is not correct.");
    if (password.length < 8) return setError("Use at least 8 characters for the new password.");
    const result = await resetPassword(email, password);
    if (!result.ok) return setError(result.error);
    setError("");
    setStep("done");
  }

  const back = (
    <Link to="/login" className="font-semibold text-accent hover:underline">
      Back to sign in
    </Link>
  );

  return (
    <AuthShell
      title="Reset password"
      subtitle={step === "email" ? "Enter your email and we'll give you a reset code." : "Choose a new password."}
      footer={back}
    >
      {error && (
        <p role="alert" className="mb-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-accent-dark ring-1 ring-red-200">
          {error}
        </p>
      )}

      {step === "email" && (
        <form onSubmit={sendCode} noValidate className="space-y-5">
          <TextField id="email" label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type="submit" disabled={!email} className={buttonClasses("primary", "w-full py-3 text-base disabled:opacity-50")}>
            Send reset code
          </button>
        </form>
      )}

      {step === "code" && (
        <form onSubmit={reset} noValidate className="space-y-5">
          <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200">
            Demo mode: no email is sent. Your code is <strong className="tracking-widest">{sentCode}</strong>.
          </p>
          <TextField id="code" label="Reset code" inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value)} />
          <TextField
            id="new-password"
            label="New password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            hint="At least 8 characters."
          />
          <button type="submit" disabled={!code || !password} className={buttonClasses("primary", "w-full py-3 text-base disabled:opacity-50")}>
            Reset password
          </button>
        </form>
      )}

      {step === "done" && (
        <div className="text-center">
          <p className="font-semibold text-ink">Your password has been changed.</p>
          <Link to="/login" className={buttonClasses("primary", "mt-5 w-full py-3 text-base")}>
            Sign in
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
