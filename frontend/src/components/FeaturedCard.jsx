import { Link } from "react-router-dom";
import BookCover from "./BookCover";
import { ArrowRight } from "./Icons";

export default function FeaturedCard({ book }) {
  if (!book) return null;

  return (
    <Link
      to={`/books/${book.slug}`}
      className="group relative block w-full max-w-[390px]"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[3rem] bg-brass/10 blur-3xl transition-opacity duration-500 group-hover:bg-brass/20"
      />

      <div className="relative rounded-[1.75rem] border border-white/15 bg-white/[0.045] p-3 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl transition duration-500 ease-expo group-hover:-translate-y-2 group-hover:rotate-0 lg:rotate-[-2deg]">
        <div className="flex items-center justify-between px-2 pb-3 pt-1 text-[10px] uppercase tracking-[0.22em] text-muted">
          <span>Featured this week</span>
          <span className="text-brass">No. 001</span>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
          <BookCover
            book={book}
            decorative
            eager
            procedural
            className="h-full w-full transition-transform duration-700 ease-expo group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/70 via-night/5 to-transparent" />
        </div>

        <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-4">
          <div>
            <p className="text-sm text-ink">{book.title}</p>
            <p className="mt-0.5 text-xs text-muted">
              {book.pages} pages · {book.copiesAvailable} available
            </p>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-ink transition duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-night">
            <ArrowRight />
          </span>
        </div>
      </div>
    </Link>
  );
}
