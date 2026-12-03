import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Reveal from "../components/Reveal";
import Eyebrow from "../components/Eyebrow";
import usePageTitle from "../hooks/usePageTitle";
import BookCard from "../components/BookCard";
import { ArrowRight, ChevronDown, Search, Shuffle } from "../components/Icons";
import { curatedIndex, GENRES } from "../data/books";
import useBooks from "../hooks/useBooks";

const sortOptions = [
  { value: "curated", label: "Curated order" },
  { value: "title", label: "Title A–Z" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "available", label: "Most available" },
];

export default function Books() {
  usePageTitle("The shelf");
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("curated");
  const { books, status, error, reload } = useBooks();

  const activeGenre = searchParams.get("genre") ?? "all";

  useEffect(() => {
    if (searchParams.get("shuffle") === "1" && books.length) {
      const random = books[Math.floor(Math.random() * books.length)];
      navigate(`/books/${random.slug}`, { replace: true });
    }
  }, [searchParams, navigate, books]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = books.filter((book) => {
      const matchesGenre =
        activeGenre === "all" || book.genre === activeGenre;
      const matchesQuery =
        !needle ||
        book.title.toLowerCase().includes(needle) ||
        book.author.toLowerCase().includes(needle);
      return matchesGenre && matchesQuery;
    });

    const sorted = [...list];
    if (sort === "curated") {
      sorted.sort(
        (a, b) =>
          (curatedIndex.get(a.slug) ?? 999) -
          (curatedIndex.get(b.slug) ?? 999),
      );
    } else if (sort === "title") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "newest") {
      sorted.sort((a, b) => b.year - a.year);
    } else if (sort === "oldest") {
      sorted.sort((a, b) => a.year - b.year);
    } else if (sort === "available") {
      sorted.sort((a, b) => b.copiesAvailable - a.copiesAvailable);
    }
    return sorted;
  }, [activeGenre, query, sort, books]);

  const selectGenre = (genre) => {
    const next = new URLSearchParams(searchParams);
    next.delete("shuffle");
    if (genre === "all") next.delete("genre");
    else next.set("genre", genre);
    setSearchParams(next, { replace: true });
  };

  const surpriseMe = () => {
    if (!books.length) return;
    const random = books[Math.floor(Math.random() * books.length)];
    navigate(`/books/${random.slug}`);
  };

  return (
    <div className="relative">
      <section className="relative overflow-hidden pb-12 pt-32 sm:pt-36">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-brass/10 blur-[120px]"
        />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>The collection</Eyebrow>
            <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.8rem,6.5vw,5.6rem)] leading-[0.92] text-ink">
              Find your next <em className="italic text-brass">door</em>.
            </h1>
            <p className="mt-6 max-w-xl text-pretty leading-8 text-muted">
              Eight books, chosen one at a time. Search by title or author, or
              follow a shelf that sounds like your kind of evening.
            </p>
          </Reveal>
        </div>
      </section>

      {status === "offline" && (
        <div className="mx-auto max-w-[1240px] px-5 pb-4 sm:px-8 lg:px-10">
          <div
            role="status"
            className="flex flex-col gap-3 rounded-xl border border-brass/25 bg-brass/[0.06] px-4 py-3 text-xs text-brass-soft sm:flex-row sm:items-center sm:justify-between"
          >
            <span>
              {error} Showing the bundled shelf for now.
            </span>
            <button
              type="button"
              onClick={reload}
              className="self-start rounded-full border border-brass/30 px-3 py-1.5 text-brass-soft transition hover:border-brass/60 hover:text-ink sm:self-auto"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      <section className="sticky top-[72px] z-30 border-y border-white/10 bg-night/85 backdrop-blur-xl">
        <div className="mx-auto max-w-[1240px] px-5 py-4 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 focus-within:border-brass/50 lg:w-80">
              <Search className="h-4 w-4 shrink-0 text-muted" />
              <label htmlFor="book-search" className="sr-only">
                Search books
              </label>
              <input
                id="book-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search title or author"
                className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted/60 focus:outline-none"
              />
            </div>

            <div className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 lg:pb-0">
              <button
                type="button"
                onClick={() => selectGenre("all")}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs transition ${
                  activeGenre === "all"
                    ? "border-brass bg-brass text-night"
                    : "border-white/10 bg-white/[0.02] text-muted hover:border-white/25 hover:text-ink"
                }`}
              >
                All
              </button>
              {GENRES.map((genre) => (
                <button
                  key={genre.id}
                  type="button"
                  onClick={() => selectGenre(genre.id)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs transition ${
                    activeGenre === genre.id
                      ? "border-brass bg-brass text-night"
                      : "border-white/10 bg-white/[0.02] text-muted hover:border-white/25 hover:text-ink"
                  }`}
                >
                  {genre.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <label htmlFor="book-sort" className="sr-only">
                  Sort books
                </label>
                <select
                  id="book-sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="appearance-none rounded-full border border-white/10 bg-white/[0.03] py-2 pl-4 pr-9 text-xs text-ink focus:border-brass/50 focus:outline-none"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              </div>

              <button
                type="button"
                onClick={surpriseMe}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-muted transition hover:border-brass/40 hover:text-ink"
              >
                <Shuffle className="h-3.5 w-3.5 text-brass" />
                Surprise me
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between gap-4 pb-7 text-xs text-muted">
            <p>
              Showing{" "}
              <span className="text-ink">{filtered.length}</span> of{" "}
              {books.length} books
              {activeGenre !== "all" && (
                <>
                  {" "}
                  in{" "}
                  <span className="text-ink">
                    {GENRES.find((genre) => genre.id === activeGenre)?.label}
                  </span>
                </>
              )}
            </p>
            <div className="flex items-center gap-4">
              {status === "loading" && (
                <span className="text-muted/60">Syncing shelf…</span>
              )}
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-brass-soft transition hover:text-ink"
                >
                  Clear search
                </button>
              )}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {filtered.map((book, index) => (
                <Reveal
                  key={book.slug}
                  delay={Math.min(index, 6) * 55}
                  className="h-full"
                >
                  <BookCard book={book} index={index} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 px-6 py-24 text-center">
              <p className="font-serif text-3xl text-ink">
                Nothing on this shelf yet.
              </p>
              <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
                Try a different search, or clear the filters and let the whole
                collection back in.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  selectGenre("all");
                }}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-medium text-night transition hover:bg-brass-soft"
              >
                Reset the shelf
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
