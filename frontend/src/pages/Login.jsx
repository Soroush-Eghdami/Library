import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import usePageTitle from "../hooks/usePageTitle";
import { useAuth } from "../context/AuthContext";
import { fieldClass, labelClass } from "../components/formStyles";
import { ArrowRight, Eye, EyeOff } from "../components/Icons";

export default function Login() {
  usePageTitle("Sign in");
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("");
    setSubmitting(true);

    const form = new FormData(event.currentTarget);

    try {
      await signIn(
        String(form.get("email")).trim(),
        String(form.get("password")),
        form.get("remember") === "on",
      );
      const from = location.state?.from;
      navigate(typeof from === "string" ? from : "/books", { replace: true });
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Members"
      title="Welcome back."
      subtitle="Your books are where you left them. Sign in and pick up the thread."
      footer={
        <>
          New here?{" "}
          <Link
            to="/register"
            className="text-brass-soft underline decoration-brass/40 underline-offset-4 transition hover:text-ink"
          >
            Request a library card
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="login-email" className={labelClass}>
            Email address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            required
            className={`mt-2 ${fieldClass}`}
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-4">
            <label htmlFor="login-password" className={labelClass}>
              Password
            </label>
            <button
              type="button"
              onClick={() =>
                setStatus("Password reset is a demo — no email is sent.")
              }
              className="text-[11px] text-brass-soft transition-colors hover:text-ink"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative mt-2">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Your password"
              required
              className={`${fieldClass} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-xs text-muted">
          <input
            type="checkbox"
            name="remember"
            defaultChecked
            className="h-4 w-4 rounded border-white/20 bg-white/5 accent-brass"
          />
          Keep me signed in on this device
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brass px-5 py-3.5 text-sm font-medium text-night shadow-[0_0_34px_-8px_rgba(245,181,68,0.7)] transition duration-300 hover:bg-brass-soft disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Signing in…" : "Sign in"}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>

        <p
          role="status"
          aria-live="polite"
          className={`min-h-5 text-sm ${
            error ? "text-rose-300" : "text-brass-soft"
          }`}
        >
          {error || status}
        </p>

        <p className="text-[11px] leading-5 text-muted/50">
          Sessions are kept with a token from the Django API.
        </p>
      </form>
    </AuthShell>
  );
}
