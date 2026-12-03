import { Link } from "react-router-dom";
import { Logo } from "./Logo";

export default function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-night">
      <div className="grain" aria-hidden="true" />

      <div className="relative grid min-h-screen lg:grid-cols-[1.04fr_0.96fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-white/10 p-12 lg:flex">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-brass/10 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-14 bottom-0 top-32 rounded-t-[999px] border border-white/[0.07]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-28 bottom-0 top-48 rounded-t-[999px] border border-white/[0.05]"
          />

          <Link to="/" aria-label="Book-worm — home" className="relative">
            <Logo />
          </Link>

          <div className="relative max-w-lg">
            <p className="font-serif text-[clamp(2.6rem,4.4vw,4.4rem)] leading-[1.02] text-ink">
              “A room without books is like a body without a{" "}
              <em className="italic text-brass">soul</em>.”
            </p>
            <p className="mt-6 text-sm text-muted">— Cicero, more or less</p>
          </div>

          <div className="relative flex items-center gap-4 text-xs text-muted">
            <span className="h-px w-10 bg-brass/50" />
            Eight books. Three genres. One quiet room.
          </div>
        </aside>

        <main className="relative flex flex-col">
          <div className="flex items-center justify-between p-5 lg:hidden">
            <Link to="/" aria-label="Book-worm — home">
              <Logo />
            </Link>
            <Link
              to="/"
              className="text-xs text-muted transition-colors hover:text-ink"
            >
              Back to the library
            </Link>
          </div>

          <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8">
            <div className="w-full max-w-md">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-brass">
                {eyebrow}
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.4rem,4vw,3.4rem)] leading-[0.98] text-ink">
                {title}
              </h1>
              <p className="mt-4 text-pretty text-sm leading-7 text-muted">
                {subtitle}
              </p>

              <div className="mt-8">{children}</div>

              <div className="mt-7 text-sm text-muted">{footer}</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
