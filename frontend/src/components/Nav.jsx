import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "./Logo";
import { ArrowRight, Close, Menu } from "./Icons";
import { useAuth } from "../context/AuthContext";

const links = [
  { label: "The shelf", to: "/books" },
  { label: "Collections", to: "/#collections" },
  { label: "Reading rooms", to: "/#rooms" },
  { label: "Membership", to: "/#membership" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() ?? "";

  const handleSignOut = async () => {
    await signOut();
    setOpen(false);
    navigate("/books");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open
          ? "border-b border-white/10 bg-night/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          to="/"
          aria-label="Book-worm — home"
          className="rounded-sm transition-opacity hover:opacity-80"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 lg:flex"
        >
          {links.map((link) => {
            const active =
              link.to === "/books" && location.pathname.startsWith("/books");
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm transition-colors hover:text-ink ${
                  active ? "text-ink" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          {user ? (
            <>
              <Link
                to="/my-shelf"
                className="group flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-[11px] text-brass-soft">
                  {initial}
                </span>
                My shelf
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-medium text-night shadow-[0_0_30px_-6px_rgba(245,181,68,0.55)] transition duration-300 hover:bg-brass-soft hover:shadow-[0_0_36px_-4px_rgba(245,181,68,0.7)]"
              >
                Get a card
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-ink transition-colors hover:border-white/25 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-white/10 bg-night/95 backdrop-blur-xl lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-[1240px] flex-col px-5 py-4 sm:px-8"
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="border-b border-white/5 py-4 font-serif text-2xl text-ink"
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <div className="flex items-center gap-4 pt-5">
                <Link
                  to="/my-shelf"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-center text-sm text-ink"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-[10px] text-brass-soft">
                    {initial}
                  </span>
                  My shelf
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex-1 rounded-full border border-white/15 px-5 py-3 text-center text-sm text-muted"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4 pt-5">
                <Link
                  to="/login"
                  className="flex-1 rounded-full border border-white/15 px-5 py-3 text-center text-sm text-ink"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="flex-1 rounded-full bg-brass px-5 py-3 text-center text-sm font-medium text-night"
                >
                  Get a card
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
