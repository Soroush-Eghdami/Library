import { BOOKS } from "../data/books";

/**
 * The API uses Django's snake_case field names. The UI was written against a
 * friendlier camelCase shape, so this is the one place that translates.
 */
export function normalizeBook(raw) {
  if (!raw) return null;

  const local = BOOKS.find((book) => book.slug === raw.slug);

  return {
    id: raw.id,
    slug: raw.slug,
    title: raw.title,
    author: raw.author,
    genre: raw.genre,
    year: raw.published_year ?? local?.year ?? null,
    pages: raw.pages ?? local?.pages ?? null,
    isbn: raw.isbn ?? local?.isbn ?? "",
    cover:
      raw.cover_url || local?.cover || `/covers/${raw.slug}.jpg`,
    blurb: raw.description || local?.blurb || "",
    copiesTotal: raw.total_copies ?? local?.copiesTotal ?? 0,
    copiesAvailable:
      raw.available_copies ?? local?.copiesAvailable ?? 0,
    featured: Boolean(raw.featured),
    rating: raw.rating,
    isBorrowed: Boolean(raw.is_borrowed),
    isWaitlisted: Boolean(raw.is_waitlisted),
    waitlistCount: raw.waitlist_count ?? 0,
    activeBorrow: raw.active_borrow
      ? {
          id: raw.active_borrow.id,
          borrowedAt: raw.active_borrow.borrowed_at,
          dueAt: raw.active_borrow.due_at,
        }
      : null,
  };
}

export function normalizeBorrow(raw) {
  return {
    id: raw.id,
    book: normalizeBook(raw.book),
    borrowedAt: raw.borrowed_at,
    dueAt: raw.due_at,
    returnedAt: raw.returned_at,
    status: raw.status,
    isOverdue: raw.is_overdue,
    daysOverdue: raw.days_overdue,
  };
}

export function normalizeBooks(items) {
  return (items ?? []).map(normalizeBook).filter(Boolean);
}
