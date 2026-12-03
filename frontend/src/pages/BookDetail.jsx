import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import BookCover from "../components/BookCover";
import BookCard from "../components/BookCard";
import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";
import usePageTitle from "../hooks/usePageTitle";
import useBook from "../hooks/useBook";
import useBooks from "../hooks/useBooks";
import { useAuth } from "../context/AuthContext";
import { ArrowRight, Check, ChevronDown } from "../components/Icons";
import {
  GENRE_LABELS,
  GENRES,
  relatedBooks,
} from "../data/books";
import {
  borrowBook,
  joinWaitlist,
  leaveWaitlist,
  returnBook,
} from "../lib/api";
import { normalizeBook } from "../lib/normalize";

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

export default function BookDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { book, status, error, setBook, reload } = useBook(slug);
  const { books } = useBooks();
  const [message, setMessage] = useState("");
  const [messageTone, setMessageTone] = useState("info");
  const [pending, setPending] = useState(false);

  usePageTitle(book ? book.title : "Book not found");

  useEffect(() => {
    setMessage("");
    setMessageTone("info");
  }, [slug]);

  if (!book) {
    if (status === "loading") {
      return (
        <div className="flex min-h-[75vh] items-center justify-center px-5 pt-28">
          <p className="text-sm text-muted">Opening the book…</p>
        </div>
      );
    }

    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center px-5 pt-28 text-center">
        <p className="font-serif text-7xl leading-none text-brass">404</p>
        <h1 className="mt-5 font-serif text-4xl text-ink">
          This shelf is empty.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-muted">
          We couldn&apos;t find a book called “{slug}”. It may have been
          reshelved, or the link may have picked up a typo along the way.
        </p>
        <Link
          to="/books"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-3 text-sm font-medium text-night transition hover:bg-brass-soft"
        >
          Back to the shelf
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const genre = GENRES.find((item) => item.id === book.genre);
  const available = book.copiesAvailable > 0;
  const borrowed = book.isBorrowed;
  const waitlisted = book.isWaitlisted;
  const related = relatedBooks(book, 3, books);
  const availabilityPercent =
    book.copiesTotal > 0
      ? Math.round((book.copiesAvailable / book.copiesTotal) * 100)
      : 0;
  const dueDate = formatDate(book.activeBorrow?.dueAt);
  const from = `${location.pathname}${location.search}`;
  const syncing = status === "loading";

  const actionLabel = pending
    ? "Working…"
    : syncing
      ? "Checking shelf…"
      : !user
      ? available
        ? "Sign in to borrow"
        : "Sign in to join"
      : borrowed
        ? "Return book"
        : waitlisted
          ? "Leave waitlist"
          : available
            ? "Borrow this book"
            : "Join the waitlist";

  const handleAction = async () => {
    if (!user) {
      navigate("/login", { state: { from } });
      return;
    }

    setPending(true);
    setMessage("");
    setMessageTone("info");

    try {
      let result;
      if (borrowed) {
        result = await returnBook(slug);
      } else if (waitlisted) {
        result = await leaveWaitlist(slug);
      } else if (available) {
        result = await borrowBook(slug);
      } else {
        result = await joinWaitlist(slug);
      }

      if (result.book) setBook(normalizeBook(result.book));
      setMessage(result.detail);
      setMessageTone("success");
    } catch (err) {
      if (err.status === 401) {
        navigate("/login", { state: { from } });
        return;
      }
      if (err.status === 409) {
        // Someone changed the shelf while this page was open. Resync the
        // button so the reader sees the true state instead of a dead end.
        await reload();
      }
      setMessage(err.message);
      setMessageTone("error");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="relative overflow-hidden pb-24 pt-28 sm:pt-32">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-80 w-[38rem] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: genre?.glow ?? "rgba(245,181,68,0.2)" }}
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-white/20">
              /
            </li>
            <li>
              <Link to="/books" className="transition-colors hover:text-ink">
                The shelf
              </Link>
            </li>
            <li aria-hidden="true" className="text-white/20">
              /
            </li>
            <li className="text-ink">{book.title}</li>
          </ol>
        </nav>

        {status === "offline" && (
          <p
            role="status"
            className="mt-5 rounded-xl border border-brass/25 bg-brass/[0.06] px-4 py-3 text-xs text-brass-soft"
          >
            {error} This page is showing the bundled copy; borrowing needs the
            API.
          </p>
        )}

        <div className="mt-8 grid gap-12 lg:grid-cols-[380px_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2rem] blur-2xl"
                style={{ background: genre?.glow ?? "rgba(245,181,68,0.2)" }}
              />
              <BookCover
                book={book}
                eager
                showLabel={false}
                className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl border border-white/15 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]"
              />
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-muted">
                    Availability
                  </p>
                  <p className="mt-1.5 font-serif text-3xl leading-none text-ink">
                    {book.copiesAvailable}
                    <span className="text-base text-muted">
                      {" "}
                      / {book.copiesTotal}
                    </span>
                  </p>
                </div>
                <span
                  className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] ${
                    available
                      ? "border-teal/20 text-teal"
                      : "border-white/10 text-muted"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      available ? "bg-teal" : "bg-muted"
                    }`}
                  />
                  {available ? "On shelf" : "All out"}
                </span>
              </div>

              <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brass to-brass-soft transition-[width] duration-700"
                  style={{ width: `${availabilityPercent}%` }}
                />
              </div>
              <p className="mt-3 text-xs leading-5 text-muted">
                {available
                  ? `${book.copiesAvailable} ${
                      book.copiesAvailable === 1 ? "copy" : "copies"
                    } ready to borrow.`
                  : `Every copy is out. ${
                      book.waitlistCount
                        ? `${book.waitlistCount} ${
                            book.waitlistCount === 1 ? "reader is" : "readers are"
                          } waiting.`
                        : "Join the waitlist and we'll save you a spot."
                    }`}
              </p>
            </div>
          </div>

          <div>
            <Reveal>
              <Eyebrow>{genre?.tagline ?? "From the shelf"}</Eyebrow>
              <h1 className="mt-4 font-serif text-[clamp(2.8rem,6vw,5rem)] leading-[0.94] text-ink">
                {book.title}
              </h1>
              <p className="mt-3 text-lg text-muted">by {book.author}</p>
            </Reveal>

            <Reveal delay={80}>
              <p className="mt-7 max-w-2xl text-pretty text-base leading-8 text-muted sm:text-lg">
                {book.blurb}
              </p>
            </Reveal>

            <Reveal delay={140}>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-white/10 py-6 text-sm sm:grid-cols-4">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Published
                  </dt>
                  <dd className="mt-1.5 text-ink">{book.year}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Pages
                  </dt>
                  <dd className="mt-1.5 text-ink">{book.pages}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    Genre
                  </dt>
                  <dd className="mt-1.5 flex items-center gap-2 text-ink">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: genre?.accent ?? "#f5b544" }}
                    />
                    {GENRE_LABELS[book.genre]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    ISBN
                  </dt>
                  <dd className="mt-1.5 tabular-nums text-ink">{book.isbn}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-ink">
                      {borrowed
                        ? "On your shelf"
                        : waitlisted
                          ? "On the waitlist"
                          : available
                            ? "Ready when you are"
                            : "Currently checked out"}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted">
                      {borrowed
                        ? dueDate
                          ? `Due back ${dueDate}. No late fees, ever.`
                          : "Due back in 14 days. No late fees, ever."
                        : waitlisted
                          ? "We'll let you know the moment a copy returns."
                          : !user
                            ? "Sign in and we'll keep this one for you."
                            : available
                              ? "Borrow it for 14 days. Bring it back whenever you're done."
                              : "Join the waitlist and we'll hold your place."}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAction}
                    disabled={pending || syncing}
                    className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${
                      borrowed || waitlisted
                        ? "border border-white/15 text-ink hover:border-white/30 hover:bg-white/[0.05]"
                        : "bg-brass text-night shadow-[0_0_30px_-8px_rgba(245,181,68,0.7)] hover:bg-brass-soft"
                    }`}
                  >
                    {borrowed ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                    {actionLabel}
                  </button>
                </div>

                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-3 min-h-5 text-xs ${
                    messageTone === "error" ? "text-rose-300" : "text-brass-soft"
                  }`}
                >
                  {message}
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <Link
                to="/books"
                className="group mt-7 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
              >
                <ChevronDown className="h-4 w-4 rotate-90" />
                Back to the shelf
              </Link>
            </Reveal>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20 border-t border-white/10 pt-12 sm:mt-24">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <Reveal>
                <Eyebrow>Keep reading</Eyebrow>
                <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] leading-tight text-ink">
                  If this one opened a door…
                </h2>
              </Reveal>
              <Reveal delay={80}>
                <Link
                  to="/books"
                  className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  Browse the whole shelf
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal
                  key={item.slug}
                  delay={index * 70}
                  className="h-full"
                >
                  <BookCard book={item} index={index} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
