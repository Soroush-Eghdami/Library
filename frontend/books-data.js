// The shelf: one place for the data the detail page needs.
// Later this array is replaced by GET /api/books/<slug>/ — keep the field names stable.
// Reminder: books.html still has its own hardcoded cards, so a new book must be added
// in both places until the API becomes the single source of truth.

const BOOKS = [
  {
    slug: "the-hobbit",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "fantasy",
    year: 1937,
    pages: 310,
    isbn: "9780547928227",
    cover: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg",
    blurb:
      "Bilbo Baggins is perfectly happy with his armchair and his pantry, until a wizard and thirteen dwarves drag him into a quest for a dragon's hoard. A quiet adventure about finding courage you didn't know you had.",
    copiesTotal: 3,
    copiesAvailable: 2
  },
  {
    slug: "the-name-of-the-wind",
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    genre: "fantasy",
    year: 2007,
    pages: 662,
    isbn: "9780756404741",
    cover: "https://covers.openlibrary.org/b/isbn/9780756404741-L.jpg",
    blurb:
      "Kvothe, a legendary magician and musician, tells the story of his life: a childhood in a troupe of players, years on the streets, and a hard-won place at the University. The first book of a story about stories.",
    copiesTotal: 2,
    copiesAvailable: 1
  },
  {
    slug: "pride-and-prejudice",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "classics",
    year: 1813,
    pages: 432,
    isbn: "9780141439518",
    cover: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
    blurb:
      "Elizabeth Bennet has opinions, and Mr Darcy has an estate. What begins as mutual contempt becomes one of literature's sharpest slow burns, with plenty of wit and bad first impressions.",
    copiesTotal: 4,
    copiesAvailable: 3
  },
  {
    slug: "the-great-gatsby",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "classics",
    year: 1925,
    pages: 180,
    isbn: "9780743273565",
    cover: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
    blurb:
      "Nick Carraway moves next door to a man who throws enormous parties and never explains why. A short, glittering novel about longing, money, and the green light at the end of a dock.",
    copiesTotal: 2,
    copiesAvailable: 0
  },
  {
    slug: "to-kill-a-mockingbird",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "classics",
    year: 1960,
    pages: 336,
    isbn: "9780061120084",
    cover: "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg",
    blurb:
      "Scout Finch grows up in a small Alabama town while her father defends a Black man accused of a crime the town has already decided he committed. Told with warmth, humour, and a child's clear eyes.",
    copiesTotal: 3,
    copiesAvailable: 1
  },
  {
    slug: "frankenstein",
    title: "Frankenstein",
    author: "Mary Shelley",
    genre: "classics",
    year: 1818,
    pages: 273,
    isbn: "9780486282114",
    cover: "https://covers.openlibrary.org/b/isbn/9780486282114-L.jpg",
    blurb:
      "Victor Frankenstein assembles a living creature and immediately regrets it. What follows is less a monster story than a story about abandonment, responsibility, and what we owe the things we make.",
    copiesTotal: 2,
    copiesAvailable: 2
  },
  {
    slug: "1984",
    title: "1984",
    author: "George Orwell",
    genre: "scifi",
    year: 1949,
    pages: 328,
    isbn: "9780451524935",
    cover: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
    blurb:
      "Winston Smith works at the Ministry of Truth, rewriting the past for a Party that watches everything. His small rebellion begins with a notebook and a dangerous interest in the truth.",
    copiesTotal: 3,
    copiesAvailable: 2
  },
  {
    slug: "dune",
    title: "Dune",
    author: "Frank Herbert",
    genre: "scifi",
    year: 1965,
    pages: 412,
    isbn: "9780441172719",
    cover: "https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg",
    blurb:
      "The desert planet Arrakis is the only source of spice, and young Paul Atreides is about to inherit a war. Politics, ecology, religion, and giant sandworms, in one very large book.",
    copiesTotal: 2,
    copiesAvailable: 1
  }
];

const GENRE_LABELS = {
  fantasy: "Fantasy",
  classics: "Classics",
  scifi: "Sci-Fi"
};
