import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../components/ui/AuthShell.jsx";
import TextField from "../components/ui/TextField.jsx";
import { loginUser } from "../api/auth.js";
import { buttonClasses } from "../lib/styles.js";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

 async function handleSubmit(e) {
  e.preventDefault();
  setBusy(true);
  setError("");

  try {
    const result = await loginUser({ email, password });
    if (result) {
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } else {
      setError(result.error);
    }
  } catch (error) {
    console.error("Login error:", error);
    setError("Something went wrong. Please try again.");
  } finally {
    setBusy(false);
  }
}

  return (
    <AuthShell
      title="Sign in"
      subtitle="Welcome back. Sign in to your account."
      footer={
        <>
          New here?{" "}
          <Link to="/register" className="font-semibold text-accent hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {error && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-accent-dark ring-1 ring-red-200">
            {error}
          </p>
        )}
        <TextField id="email" label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <div>
          <TextField
            id="password"
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="mt-2 text-right">
            <Link to="/forgot-password" className="text-sm font-semibold text-accent hover:underline">
              Forgot password?
            </Link>
          </div>
        </div>
        <button type="submit" disabled={busy || !email || !password} className={buttonClasses("primary", "w-full py-3 text-base disabled:opacity-50")}>
          {busy ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </AuthShell>
  );
}
