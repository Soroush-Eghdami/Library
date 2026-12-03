import { Link } from "react-router-dom";
import BookCover from "./BookCover";
import { ArrowUpRight } from "./Icons";
import { GENRE_LABELS, GENRES } from "../data/books";

export default function BookCard({ book, index = 0 }) {
  const genre = GENRES.find((item) => item.id === book.genre);
  const available = book.copiesAvailable > 0;

  return (
    <Link
      to={`/books/${book.slug}`}
      className="group relative block h-full"
      style={{ "--genre": genre?.accent ?? "#f5b544" }}
    >
      <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-3 transition duration-500 ease-expo group-hover:-translate-y-1.5 group-hover:border-white/20 group-hover:bg-white/[0.04] group-hover:shadow-[0_28px_70px_-32px_var(--genre)]">
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl">
          <BookCover
            book={book}
            decorative
            showLabel={false}
            className="h-full w-full transition-transform duration-700 ease-expo group-hover:scale-[1.04]"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <span className="absolute bottom-3 right-3 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full bg-brass text-night opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
          <div className="flex items-center justify-between gap-3">
            <span
              className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em]"
              style={{ color: genre?.accent ?? "#f5b544" }}
            >
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full"
                style={{ background: genre?.accent ?? "#f5b544" }}
              />
              {GENRE_LABELS[book.genre]}
            </span>
            <span
              aria-hidden="true"
              className="text-[10px] tabular-nums text-muted/70"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mt-2 font-serif text-[1.35rem] leading-tight text-ink transition-colors group-hover:text-brass-soft">
            {book.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{book.author}</p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs text-muted">
            <span>{book.year}</span>
            <span className="h-px flex-1 bg-white/5" />
            <span
              className={`flex items-center gap-1.5 ${
                available ? "text-teal" : "text-muted"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  available ? "bg-teal" : "bg-muted"
                }`}
              />
              {available
                ? `${book.copiesAvailable} available`
                : "Waitlist"}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
