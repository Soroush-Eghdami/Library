import { Link } from "react-router-dom";
import { ArrowRight } from "../components/Icons";
import usePageTitle from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");

  return (
    <div className="flex min-h-[78vh] flex-col items-center justify-center px-5 pt-28 text-center">
      <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-brass">
        Lost in the stacks
      </p>
      <p className="text-stroke mt-3 select-none font-serif text-[clamp(7rem,20vw,15rem)] leading-[0.8]">
        404
      </p>
      <h1 className="mt-5 font-serif text-[clamp(2.2rem,5vw,3.6rem)] leading-tight text-ink">
        This page is off the shelf.
      </h1>
      <p className="mt-4 max-w-md text-pretty text-sm leading-7 text-muted">
        The link may be old, the book may have moved, or a page may have been
        quietly dog-eared out of existence.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-medium text-night transition hover:bg-brass-soft"
        >
          Back to the library
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/books"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-ink transition hover:border-white/30 hover:bg-white/[0.05]"
        >
          Browse the shelf
        </Link>
      </div>
    </div>
  );
}
