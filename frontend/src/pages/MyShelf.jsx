import { useCallback, useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import BookCover from "../components/BookCover";
import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";
import usePageTitle from "../hooks/usePageTitle";
import { useAuth } from "../context/AuthContext";
import { listBorrows, returnBook } from "../lib/api";
import { normalizeBorrow } from "../lib/normalize";
import { ArrowRight, Check } from "../components/Icons";

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";

export default function MyShelf() {
  usePageTitle("My shelf");
  const { user, ready } = useAuth();
  const location = useLocation();
  const [loans, setLoans] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [pendingId, setPendingId] = useState(null);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const data = await listBorrows({ active: 1 });
      setLoans(data.map(normalizeBorrow));
      setStatus("ready");
      setError("");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    if (user) load();
  }, [user, load]);

  const handleReturn = async (loan) => {
    setPendingId(loan.id);
    setError("");
    try {
      await returnBook(loan.book.slug);
      setLoans((current) => current.filter((item) => item.id !== loan.id));
    } catch (err) {
      setError(err.message);
    } finally {
      setPendingId(null);
    }
  };

  if (!ready) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center px-5 pt-28">
        <p className="text-sm text-muted">Checking your card…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return (
    <div className="relative overflow-hidden pb-24 pt-32">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/3 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-brass/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <Eyebrow>Your card</Eyebrow>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,6vw,5rem)] leading-[0.94] text-ink">
            Your <em className="italic text-brass">shelf</em>.
          </h1>
          <p className="mt-5 max-w-xl text-pretty leading-8 text-muted">
            Hello, {user.name}. Everything you have out right now, with the
            date it needs to come home.
          </p>
        </Reveal>

        {error && (
          <div
            role="status"
            className="mt-8 rounded-xl border border-rose-400/25 bg-rose-400/[0.06] px-4 py-3 text-xs text-rose-300"
          >
            {error}
          </div>
        )}

        {status === "loading" ? (
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-16 text-center">
            <p className="text-sm text-muted">Fetching your loans…</p>
          </div>
        ) : loans.length === 0 ? (
          <Reveal className="mt-12 flex flex-col items-center rounded-2xl border border-dashed border-white/15 px-6 py-20 text-center">
            <p className="font-serif text-3xl text-ink">
              Nothing checked out.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              The shelf is full and the afternoon is young. Pick something
              with a promising first line.
            </p>
            <Link
              to="/books"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-medium text-night transition hover:bg-brass-soft"
            >
              Browse the shelf
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        ) : (
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {loans.map((loan, index) => (
              <Reveal key={loan.id} delay={index * 60}>
                <article className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-white/20 hover:bg-white/[0.04]">
                  <Link
                    to={`/books/${loan.book.slug}`}
                    className="w-24 shrink-0 overflow-hidden rounded-lg border border-white/10"
                  >
                    <BookCover
                      book={loan.book}
                      decorative
                      showLabel={false}
                      className="aspect-[2/3] w-full"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <span
                      className={`text-[10px] uppercase tracking-[0.18em] ${
                        loan.isOverdue ? "text-rose-300" : "text-teal"
                      }`}
                    >
                      {loan.isOverdue
                        ? `Overdue by ${loan.daysOverdue} ${
                            loan.daysOverdue === 1 ? "day" : "days"
                          }`
                        : "On loan"}
                    </span>

                    <Link
                      to={`/books/${loan.book.slug}`}
                      className="mt-1.5 font-serif text-xl leading-tight text-ink transition hover:text-brass-soft"
                    >
                      {loan.book.title}
                    </Link>
                    <p className="mt-1 text-sm text-muted">
                      {loan.book.author}
                    </p>

                    <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                      <span className="text-xs text-muted">
                        Due {formatDate(loan.dueAt)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleReturn(loan)}
                        disabled={pendingId === loan.id}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs text-ink transition hover:border-brass/40 hover:text-brass-soft disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <Check className="h-3.5 w-3.5" />
                        {pendingId === loan.id ? "Returning…" : "Return"}
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
