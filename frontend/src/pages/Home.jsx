import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import Eyebrow from "../components/Eyebrow";
import usePageTitle from "../hooks/usePageTitle";
import BookCard from "../components/BookCard";
import FeaturedCard from "../components/FeaturedCard";
import {
  ArrowRight,
  Check,
  Play,
  Sparkle,
} from "../components/Icons";
import { countByGenre, GENRES, pickFeatured } from "../data/books";
import useBooks from "../hooks/useBooks";

const BookScene = lazy(() => import("../components/BookScene"));

const marqueeItems = [
  "Fantasy",
  "The Hobbit",
  "Classics",
  "Pride and Prejudice",
  "Sci-Fi",
  "Dune",
  "1984",
  "The Name of the Wind",
  "Frankenstein",
  "To Kill a Mockingbird",
];

const rooms = [
  {
    title: "Curated, not crowded",
    text: "Eight books we actually love, not a warehouse of maybes. Every spine has a reason to be here.",
  },
  {
    title: "Borrow in seconds",
    text: "No queues, no forms, no fine print. Pick a book, take it with you, bring it back when you're done.",
  },
  {
    title: "Open at midnight",
    text: "The shelf never closes. Read when the house is quiet and the rest of the world has logged off.",
  },
];

export default function Home() {
  usePageTitle(null);
  const [status, setStatus] = useState("");
  const { books } = useBooks();
  const featured = pickFeatured(books, 4);
  const volumeCount = String(books.length).padStart(2, "0");
  const genreCount = String(GENRES.length).padStart(2, "0");

  const stats = [
    { value: volumeCount, label: "Hand-picked volumes" },
    { value: genreCount, label: "Genres on the shelf" },
    { value: "24/7", label: "Access, always" },
    { value: "00", label: "Late fees" },
  ];

  const handleJoin = (event) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setStatus(`You're on the list, ${email}. We'll save you a chair.`);
    event.currentTarget.reset();
  };

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Suspense fallback={null}>
            <BookScene />
          </Suspense>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,#07080d_0%,rgba(7,8,13,0.94)_28%,rgba(7,8,13,0.55)_52%,rgba(7,8,13,0.12)_78%,#07080d_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-night/35 sm:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-gradient-to-t from-night to-transparent"
        />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1240px] flex-col justify-center px-5 pb-24 pt-32 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr]">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 text-xs text-muted backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-brass shadow-[0_0_12px_2px_rgba(245,181,68,0.75)]" />
                  Now open — Winter 2026 collection
                </span>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="mt-7 font-serif text-[clamp(3.5rem,8.4vw,7.2rem)] leading-[0.9] tracking-[-0.015em] text-ink">
                  <span className="block">Every book</span>
                  <span className="block">
                    is a <em className="italic text-brass">door</em>
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={150}>
                <p className="mt-7 max-w-[34rem] text-pretty text-base leading-8 text-muted sm:text-lg">
                  Book-worm is a small, carefully chosen library for curious
                  minds. Eight books, three genres, and a shelf that believes
                  the best ideas arrive slowly.
                </p>
              </Reveal>

              <Reveal delay={220}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/books"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-brass px-6 py-3.5 text-sm font-medium text-night shadow-[0_0_36px_-8px_rgba(245,181,68,0.75)] transition duration-300 hover:bg-brass-soft hover:shadow-[0_0_46px_-6px_rgba(245,181,68,0.85)]"
                  >
                    Explore the collection
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href="#rooms"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.025] px-6 py-3.5 text-sm text-ink transition duration-300 hover:border-white/30 hover:bg-white/[0.06]"
                  >
                    <Play className="h-3 w-3 text-brass" />
                    Take the tour
                  </a>
                </div>
              </Reveal>

              <Reveal delay={300}>
                <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-6 border-t border-white/10 pt-7">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.24em] text-muted">
                      Volumes
                    </dt>
                    <dd className="mt-1.5 font-serif text-2xl text-ink">
                      {volumeCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.24em] text-muted">
                      Genres
                    </dt>
                    <dd className="mt-1.5 font-serif text-2xl text-ink">
                      {genreCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.24em] text-muted">
                      Access
                    </dt>
                    <dd className="mt-1.5 font-serif text-2xl text-ink">24/7</dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <Reveal delay={180} className="relative flex justify-center lg:justify-end">
              <FeaturedCard book={featured[0]} />
            </Reveal>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted">
            Scroll
          </span>
          <span className="h-10 w-px bg-gradient-to-b from-brass/70 to-transparent" />
        </div>
      </section>

      {/* ------------------------------------------------------------- marquee */}
      <section
        aria-label="What is on the shelf"
        className="marquee relative overflow-hidden border-y border-white/10 bg-night-2/40 py-5"
      >
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center"
            >
              {marqueeItems.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center">
                  <span className="whitespace-nowrap px-7 font-serif text-lg italic text-muted/80">
                    {item}
                  </span>
                  <Sparkle className="h-2.5 w-2.5 text-brass/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------- collections */}
      <section id="collections" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
            <Reveal>
              <Eyebrow>Collections</Eyebrow>
              <h2 className="mt-4 max-w-2xl font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.95] text-ink">
                Shelves with a{" "}
                <em className="italic text-brass">point of view</em>.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <Link
                to="/books"
                className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
              >
                View all 8 books
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {GENRES.map((genre, index) => (
              <Reveal key={genre.id} delay={index * 90} className="h-full">
                <Link
                  to={`/books?genre=${genre.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition duration-500 ease-expo hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/[0.04]"
                >
                  <div
                    className="relative aspect-[4/3] overflow-hidden"
                    style={{
                      background: `radial-gradient(circle at 32% 22%, ${genre.glow}, transparent 58%), linear-gradient(150deg, #12111c, #08090f)`,
                    }}
                  >
                    <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-night/50 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-ink backdrop-blur">
                      {genre.label}
                    </span>
                    <span className="absolute right-5 top-3 font-serif text-5xl text-white/10">
                      0{index + 1}
                    </span>

                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-700 ease-expo group-hover:scale-110"
                      style={{ borderColor: `${genre.accent}55` }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border"
                      style={{ borderColor: `${genre.accent}33` }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        background: genre.accent,
                        boxShadow: `0 0 34px 8px ${genre.glow}`,
                      }}
                    />

                    <span className="absolute bottom-5 left-5 max-w-[75%] font-serif text-2xl leading-tight text-ink/85">
                      {genre.tagline}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-serif text-2xl text-ink">
                        {genre.label}
                      </h3>
                      <span className="text-xs text-muted">
                        {countByGenre(genre.id, books)} books
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {genre.blurb}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm text-brass-soft">
                      Browse shelf
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- stats */}
      <section className="border-y border-white/10 bg-white/[0.015]">
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-y-10 px-5 py-12 sm:px-8 lg:grid-cols-4 lg:px-10">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 70}
              className="border-white/10 px-2 sm:px-6 lg:border-l lg:first:border-l-0"
            >
              <p className="font-serif text-[clamp(2.4rem,4vw,3.4rem)] leading-none text-ink">
                {stat.value}
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-muted">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------------- rooms */}
      <section id="rooms" className="relative py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <div>
            <Reveal>
              <Eyebrow>The reading experience</Eyebrow>
              <h2 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.95] text-ink">
                Built for <em className="italic text-brass">slow</em> reading.
              </h2>
              <p className="mt-6 max-w-lg text-pretty leading-8 text-muted">
                No phones, no queues, no rush. Just good light, deep chairs,
                and the particular silence of people thinking nearby.
              </p>
            </Reveal>

            <ul className="mt-10 space-y-6">
              {rooms.map((room, index) => (
                <Reveal
                  as="li"
                  key={room.title}
                  delay={index * 70}
                  className="flex gap-5 border-t border-white/10 pt-5"
                >
                  <span className="pt-0.5 font-serif text-sm text-brass">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-ink">
                      {room.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted">
                      {room.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={120} className="relative mx-auto w-full max-w-[430px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-white/10 bg-[radial-gradient(ellipse_at_50%_100%,rgba(245,181,68,0.16),transparent_62%),linear-gradient(180deg,#0d111c,#07080d)]">
              <span className="absolute inset-6 rounded-t-[999px] border border-white/10" />
              <span className="absolute inset-14 rounded-t-[999px] border border-white/[0.07]" />
              <span className="absolute inset-24 rounded-t-[999px] border border-white/[0.05]" />
              <span className="absolute bottom-0 left-1/2 h-2/3 w-px -translate-x-1/2 bg-gradient-to-t from-brass/50 to-transparent" />
              <span className="absolute bottom-10 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-brass/20 blur-3xl" />
              <span className="absolute bottom-8 left-1/2 -translate-x-1/2 font-serif text-[5.5rem] leading-none text-white/[0.06]">
                B
              </span>
            </div>

            <span className="animate-float absolute -left-3 top-[24%] inline-flex items-center gap-2 rounded-full border border-white/10 bg-night/85 px-3 py-1.5 text-[11px] text-ink shadow-lg backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brass" />
              Hand-picked
            </span>
            <span
              className="animate-float absolute -right-2 top-[43%] inline-flex items-center gap-2 rounded-full border border-white/10 bg-night/85 px-3 py-1.5 text-[11px] text-ink shadow-lg backdrop-blur"
              style={{ animationDelay: "1.2s" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              Always open
            </span>
            <span
              className="animate-float absolute -left-5 bottom-[18%] inline-flex items-center gap-2 rounded-full border border-white/10 bg-night/85 px-3 py-1.5 text-[11px] text-ink shadow-lg backdrop-blur"
              style={{ animationDelay: "2.1s" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-violet" />
              No late fees
            </span>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ featured */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
            <Reveal>
              <Eyebrow>On the shelf</Eyebrow>
              <h2 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.95] text-ink">
                This week&apos;s <em className="italic text-brass">doors</em>.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <Link
                to="/books"
                className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
              >
                View the full shelf
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {featured.map((book, index) => (
              <Reveal
                key={book.slug}
                delay={index * 80}
                className="h-full"
              >
                <BookCard book={book} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- membership */}
      <section id="membership" className="py-24 sm:py-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
          <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-night-2 px-6 py-16 text-center sm:px-12 lg:py-24">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-brass/15 blur-[110px]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 right-0 h-64 w-64 rounded-full bg-violet/10 blur-[100px]"
            />

            <div className="relative">
              <Eyebrow>Membership</Eyebrow>
              <h2 className="mt-4 font-serif text-[clamp(2.8rem,6vw,5rem)] leading-[0.95] text-ink">
                Borrow the <em className="italic text-brass">world</em>.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty leading-7 text-muted">
                One card. Every shelf. Join the readers who treat the library
                as a second home — or a first one, on the good days.
              </p>

              <form
                onSubmit={handleJoin}
                className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="join-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="join-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm text-ink placeholder:text-muted/60 transition focus:border-brass/60 focus:bg-white/[0.06] focus:outline-none"
                />
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-brass px-6 py-3.5 text-sm font-medium text-night shadow-[0_0_30px_-8px_rgba(245,181,68,0.7)] transition duration-300 hover:bg-brass-soft"
                >
                  Request a card
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </form>

              <p
                role="status"
                aria-live="polite"
                className="mt-3 min-h-5 text-sm text-brass-soft"
              >
                {status}
              </p>

              <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs text-muted">
                {[
                  "Free interlibrary loans",
                  "Members-only reading rooms",
                  "Two guest passes a month",
                ].map((perk) => (
                  <li key={perk} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-brass" />
                    {perk}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[11px] text-muted/50">
                Demo only — no email is sent.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
