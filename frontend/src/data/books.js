// One shelf, one source of truth.
// Swap this module for GET /api/books/ later and keep the field names stable.

export const GENRE_LABELS = {
  fantasy: "Fantasy",
  classics: "Classics",
  scifi: "Sci-Fi",
};

export const GENRES = [
  {
    id: "fantasy",
    label: "Fantasy",
    tagline: "Worlds with maps in the front.",
    blurb:
      "Quests, old magic, and the particular comfort of a map you can trace with a finger.",
    accent: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.28)",
  },
  {
    id: "classics",
    label: "Classics",
    tagline: "The books that built the shelf.",
    blurb:
      "Old arguments, sharp wit, and stories that keep answering questions we still ask.",
    accent: "#f5b544",
    glow: "rgba(245, 181, 68, 0.28)",
  },
  {
    id: "scifi",
    label: "Sci-Fi",
    tagline: "Tomorrow, imagined in ink.",
    blurb:
      "Desert planets, watching rooms, and the strange machinery of being human.",
    accent: "#5eead4",
    glow: "rgba(94, 234, 212, 0.24)",
  },
];

export const BOOKS = [
  {
    slug: "the-hobbit",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "fantasy",
    year: 1937,
    pages: 310,
    isbn: "9780547928227",
    cover: "/covers/the-hobbit.jpg",
    blurb:
      "Bilbo Baggins is perfectly happy with his armchair and his pantry, until a wizard and thirteen dwarves drag him into a quest for a dragon's hoard. A quiet adventure about finding courage you didn't know you had.",
    copiesTotal: 3,
    copiesAvailable: 2,
    featured: true,
  },
  {
    slug: "the-name-of-the-wind",
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    genre: "fantasy",
    year: 2007,
    pages: 662,
    isbn: "9780756404741",
    cover: "/covers/the-name-of-the-wind.jpg",
    blurb:
      "Kvothe, a legendary magician and musician, tells the story of his life: a childhood in a troupe of players, years on the streets, and a hard-won place at the University. The first book of a story about stories.",
    copiesTotal: 2,
    copiesAvailable: 1,
  },
  {
    slug: "pride-and-prejudice",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "classics",
    year: 1813,
    pages: 432,
    isbn: "9780141439518",
    cover: "/covers/pride-and-prejudice.jpg",
    blurb:
      "Elizabeth Bennet has opinions, and Mr Darcy has an estate. What begins as mutual contempt becomes one of literature's sharpest slow burns, with plenty of wit and bad first impressions.",
    copiesTotal: 4,
    copiesAvailable: 3,
    featured: true,
  },
  {
    slug: "the-great-gatsby",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "classics",
    year: 1925,
    pages: 180,
    isbn: "9780743273565",
    cover: "/covers/the-great-gatsby.jpg",
    blurb:
      "Nick Carraway moves next door to a man who throws enormous parties and never explains why. A short, glittering novel about longing, money, and the green light at the end of a dock.",
    copiesTotal: 2,
    copiesAvailable: 0,
  },
  {
    slug: "to-kill-a-mockingbird",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "classics",
    year: 1960,
    pages: 336,
    isbn: "9780061120084",
    cover: "/covers/to-kill-a-mockingbird.jpg",
    blurb:
      "Scout Finch grows up in a small Alabama town while her father defends a Black man accused of a crime the town has already decided he committed. Told with warmth, humour, and a child's clear eyes.",
    copiesTotal: 3,
    copiesAvailable: 1,
  },
  {
    slug: "frankenstein",
    title: "Frankenstein",
    author: "Mary Shelley",
    genre: "classics",
    year: 1818,
    pages: 273,
    isbn: "9780486282114",
    cover: "/covers/frankenstein.jpg",
    blurb:
      "Victor Frankenstein assembles a living creature and immediately regrets it. What follows is less a monster story than a story about abandonment, responsibility, and what we owe the things we make.",
    copiesTotal: 2,
    copiesAvailable: 2,
  },
  {
    slug: "1984",
    title: "1984",
    author: "George Orwell",
    genre: "scifi",
    year: 1949,
    pages: 328,
    isbn: "9780451524935",
    cover: "/covers/1984.jpg",
    blurb:
      "Winston Smith works at the Ministry of Truth, rewriting the past for a Party that watches everything. His small rebellion begins with a notebook and a dangerous interest in the truth.",
    copiesTotal: 3,
    copiesAvailable: 2,
    featured: true,
  },
  {
    slug: "dune",
    title: "Dune",
    author: "Frank Herbert",
    genre: "scifi",
    year: 1965,
    pages: 412,
    isbn: "9780441172719",
    cover: "/covers/dune.jpg",
    blurb:
      "The desert planet Arrakis is the only source of spice, and young Paul Atreides is about to inherit a war. Politics, ecology, religion, and giant sandworms, in one very large book.",
    copiesTotal: 2,
    copiesAvailable: 1,
    featured: true,
  },
];

export const getBook = (slug) => BOOKS.find((book) => book.slug === slug);

export const featuredBooks = BOOKS.filter((book) => book.featured);

export const curatedIndex = new Map(
  BOOKS.map((book, index) => [book.slug, index]),
);

const byCuratedOrder = (a, b) =>
  (curatedIndex.get(a.slug) ?? 999) - (curatedIndex.get(b.slug) ?? 999);

export const countByGenre = (genre, books = BOOKS) =>
  books.filter((book) => book.genre === genre).length;

export const pickFeatured = (books, limit = 4) => {
  const featured = books
    .filter((book) => book.featured)
    .sort(byCuratedOrder);
  const rest = books.filter((book) => !book.featured).sort(byCuratedOrder);
  return [...featured, ...rest].slice(0, limit);
};

export const relatedBooks = (book, limit = 3, books = BOOKS) => {
  const sameGenre = books.filter(
    (item) => item.genre === book.genre && item.slug !== book.slug,
  );
  const others = books.filter(
    (item) => item.genre !== book.genre && item.slug !== book.slug,
  );
  return [...sameGenre, ...others].slice(0, limit);
};
