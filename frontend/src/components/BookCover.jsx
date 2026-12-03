import { useState } from "react";

const palettes = [
  ["#f6c76f", "#4b1f3f"],
  ["#7ef0dd", "#0d2b46"],
  ["#f9a8b4", "#3c1150"],
  ["#6b5bd6", "#120b2c"],
  ["#f2b26b", "#5a2a1c"],
  ["#a8c98a", "#1d3a30"],
  ["#9db7e8", "#1b2440"],
  ["#e8a0c8", "#3b1230"],
];

const paletteIndex = {
  "the-hobbit": 0,
  "the-name-of-the-wind": 1,
  "pride-and-prejudice": 2,
  "the-great-gatsby": 3,
  "to-kill-a-mockingbird": 4,
  frankenstein: 5,
  1984: 6,
  dune: 7,
};

function paletteFor(book) {
  if (paletteIndex[book.slug] !== undefined) {
    return palettes[paletteIndex[book.slug]];
  }

  let hash = 0;
  for (let index = 0; index < book.title.length; index += 1) {
    hash = (hash * 31 + book.title.charCodeAt(index)) >>> 0;
  }
  return palettes[hash % palettes.length];
}

function CoverArt({ book, compact = false, showLabel = true }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden text-white ${
        compact ? "p-4" : "p-6"
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-8 h-40 w-40 rounded-full border border-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 top-16 h-28 w-28 rounded-full border border-white/15"
      />

      <span
        className={`relative text-[9px] uppercase tracking-[0.3em] opacity-75 ${
          showLabel ? "" : "invisible"
        }`}
      >
        Book-worm
      </span>
      <span
        className={`relative font-serif leading-[1.02] ${
          compact
            ? "text-[clamp(1.1rem,2.4vw,1.8rem)]"
            : "text-[clamp(1.4rem,3vw,2.4rem)]"
        }`}
      >
        {book.title}
      </span>
      <span className="relative text-[10px] uppercase tracking-[0.22em] opacity-80">
        {book.author}
      </span>
    </div>
  );
}

export default function BookCover({
  book,
  className = "",
  decorative = false,
  eager = false,
  procedural = false,
  showLabel = true,
}) {
  const [imageState, setImageState] = useState({
    cover: null,
    status: "loading",
  });
  const [from, to] = paletteFor(book);
  const state =
    imageState.cover === book.cover ? imageState.status : "loading";

  const setStatus = (status) => {
    setImageState((current) =>
      current.cover === book.cover && current.status === status
        ? current
        : { cover: book.cover, status },
    );
  };

  const checkCachedImage = (node) => {
    if (!node?.complete) return;
    setStatus(node.naturalWidth > 0 ? "loaded" : "failed");
  };

  return (
    <div
      aria-hidden={decorative ? "true" : undefined}
      className={`relative overflow-hidden bg-night-2 ${className}`}
      style={{ background: `linear-gradient(155deg, ${from}, ${to})` }}
    >
      <CoverArt book={book} compact={procedural} showLabel={showLabel} />

      {!procedural && state !== "failed" && (
        <img
          ref={checkCachedImage}
          src={book.cover}
          alt={decorative ? "" : `Cover of ${book.title} by ${book.author}`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("failed")}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            state === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
