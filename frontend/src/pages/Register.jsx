import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import usePageTitle from "../hooks/usePageTitle";
import { useAuth } from "../context/AuthContext";
import { fieldClass, labelClass } from "../components/formStyles";
import { ArrowRight, Eye, EyeOff } from "../components/Icons";

const strengthLabels = ["Too short", "Getting there", "Good", "Strong", "Very strong"];

export default function Register() {
  usePageTitle("Get a card");
  const navigate = useNavigate();
  const location = useLocation();
  const { signUp } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const score = checks.filter(Boolean).length;
  const mismatch = confirm.length > 0 && confirm !== password;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("");

    if (password.length < 8) {
      setError("Use at least 8 characters for your password.");
      return;
    }
    if (password !== confirm) {
      setError("The passwords don't match yet.");
      return;
    }

    const form = new FormData(event.currentTarget);
    setSubmitting(true);

    try {
      await signUp({
        name: String(form.get("name")).trim(),
        email: String(form.get("email")).trim(),
        password,
      });
      const from = location.state?.from;
      navigate(typeof from === "string" ? from : "/books", { replace: true });
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Join the library"
      title="Get a card."
      subtitle="One card, every shelf. Tell us who you are and we'll keep a chair warm."
      footer={
        <>
          Already a member?{" "}
          <Link
            to="/login"
            className="text-brass-soft underline decoration-brass/40 underline-offset-4 transition hover:text-ink"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="register-name" className={labelClass}>
            Full name
          </label>
          <input
            id="register-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ada Lovelace"
            required
            className={`mt-2 ${fieldClass}`}
          />
        </div>

        <div>
          <label htmlFor="register-email" className={labelClass}>
            Email address
          </label>
          <input
            id="register-email"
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
          <label htmlFor="register-password" className={labelClass}>
            Password
          </label>
          <div className="relative mt-2">
            <input
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="At least 8 characters"
              minLength={8}
              required
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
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

          <div className="mt-3">
            <div className="flex gap-1.5" aria-hidden="true">
              {checks.map((passed, index) => (
                <span
                  key={index}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    index < score
                      ? score >= 3
                        ? "bg-teal"
                        : score === 2
                          ? "bg-brass"
                          : "bg-rose-400"
                      : "bg-white/10"
                  }`}
                />
              ))}
            </div>
            <p className="mt-2 text-[11px] text-muted" aria-live="polite">
              {password ? strengthLabels[score] : "Mix letters, numbers, and a symbol."}
            </p>
          </div>
        </div>

        <div>
          <label htmlFor="register-confirm" className={labelClass}>
            Confirm password
          </label>
          <input
            id="register-confirm"
            name="confirm"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Type it again"
            required
            value={confirm}
            onChange={(event) => {
              setConfirm(event.target.value);
              setError("");
            }}
            aria-invalid={mismatch}
            className={`mt-2 ${fieldClass} ${
              mismatch ? "border-rose-400/60" : ""
            }`}
          />
          {mismatch && (
            <p className="mt-2 text-[11px] text-rose-300">
              Passwords don&apos;t match yet.
            </p>
          )}
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-5 text-muted">
          <input
            type="checkbox"
            name="terms"
            required
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-white/5 accent-brass"
          />
          I promise to return books, dog-ear responsibly, and keep the reading
          room quiet.
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brass px-5 py-3.5 text-sm font-medium text-night shadow-[0_0_34px_-8px_rgba(245,181,68,0.7)] transition duration-300 hover:bg-brass-soft disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Making your card…" : "Create my card"}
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
          Your card is stored in the Django database, not this browser.
        </p>
      </form>
    </AuthShell>
  );
}
