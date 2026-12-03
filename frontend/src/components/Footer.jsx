import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { ArrowUpRight } from "./Icons";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "The shelf", to: "/books" },
      { label: "Collections", to: "/#collections" },
      { label: "Reading rooms", to: "/#rooms" },
      { label: "Membership", to: "/#membership" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Fantasy", to: "/books?genre=fantasy" },
      { label: "Classics", to: "/books?genre=classics" },
      { label: "Sci-Fi", to: "/books?genre=scifi" },
      { label: "Surprise me", to: "/books?shuffle=1" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Newsletter", to: "/#membership" },
      { label: "Sign in", to: "/login" },
      { label: "Get a card", to: "/register" },
      { label: "hello@bookworm.dev", to: "mailto:hello@bookworm.dev" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      id="about"
      className="relative overflow-hidden border-t border-white/10 bg-night-2/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-brass/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 pt-20 sm:px-8 lg:px-10">
        <div className="grid gap-12 pb-16 lg:grid-cols-[1.15fr_1.85fr]">
          <div className="max-w-sm">
            <Link to="/" aria-label="Book-worm — home">
              <Logo />
            </Link>
            <p className="mt-5 text-sm leading-7 text-muted">
              A small library for curious minds. Open to everyone, built on
              good light, deep chairs, and the quiet conviction that books
              still change things.
            </p>
            <Link
              to="/register"
              className="group mt-7 inline-flex items-center gap-2 text-sm text-brass-soft"
            >
              Request a library card
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-strong">
                  {column.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.to.startsWith("mailto:") ? (
                        <a
                          href={link.to}
                          className="text-sm text-muted transition-colors hover:text-ink"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.to}
                          className="text-sm text-muted transition-colors hover:text-ink"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="text-stroke select-none border-t border-white/5 py-8 text-center font-serif text-[clamp(3.5rem,15.5vw,13rem)] leading-[0.85] tracking-[0.04em]"
        >
          BOOKWORM
        </div>

        <div className="flex flex-col gap-3 border-t border-white/5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Book-worm Library. All shelves reserved.</p>
          <p>Built with React, Tailwind &amp; Three.js.</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
