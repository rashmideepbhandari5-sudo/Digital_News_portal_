import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../components/ui/AuthShell.jsx";
import TextField from "../components/ui/TextField.jsx";
import { buttonClasses } from "../lib/styles.js";
import { validate } from "../utils/utility.js";
import { registerUser } from "../api/auth.js";

export default function Register() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [formsuccess, setFormSuccess] = useState("");
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const change = (field) => (e) =>
    setValues({ ...values, [field]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError(""); // Clear previous server errors

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      const result = await registerUser(values);

      if (result) {
        setFormSuccess("Your registration was successful!");
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } else {
        setFormError(result?.error || "Registration failed.");
      }
    } catch (error) {
      console.error("Registration error:", error);
      setFormError("Server is currently down. Please try again later.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title="Create an account"
      subtitle="Join to write and manage your own stories."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-accent hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {formError && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-4 py-3 text-sm text-accent-dark ring-1 ring-red-200"
          >
            {formError}
          </p>
        )}

        {formsuccess && (
          <p
            role="alert"
            className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700 ring-1 ring-green-200"
          >
            {formsuccess}
          </p>
        )}

        <TextField
          id="name"
          label="Full name"
          autoComplete="name"
          value={values.name}
          onChange={change("name")}
          error={errors.name}
          maxLength={60}
        />
        <TextField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={change("email")}
          error={errors.email}
        />
        <TextField
          id="phone"
          label="Phone number"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={change("phone")}
          error={errors.phone}
          maxLength={20}
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          value={values.password}
          onChange={change("password")}
          error={errors.password}
          hint="At least 8 characters."
        />
        <TextField
          id="confirm"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          value={values.confirm}
          onChange={change("confirm")}
          error={errors.confirm}
        />
        <button
          type="submit"
          disabled={busy}
          className={buttonClasses(
            "primary",
            "w-full py-3 text-base disabled:opacity-50",
          )}
        >
          {busy ? "Creating account..." : "Create account"}
        </button>
      </form>
    </AuthShell>
  );
}
