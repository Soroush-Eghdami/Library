import { useCallback, useEffect, useState } from "react";
import { getBook as findLocalBook } from "../data/books";
import { getBook as fetchBook } from "../lib/api";
import { normalizeBook } from "../lib/normalize";

/**
 * Loads one book from the API. The local copy is used as the first paint and
 * as an offline fallback, so a slow request never blanks the detail page.
 */
export default function useBook(slug) {
  const [book, setBook] = useState(() => findLocalBook(slug) ?? null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const local = findLocalBook(slug) ?? null;

    setBook(local);
    setStatus("loading");
    setError("");

    fetchBook(slug)
      .then((raw) => {
        if (cancelled) return;
        setBook(normalizeBook(raw));
        setStatus("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 404) {
          setBook(null);
          setStatus("missing");
        } else {
          setBook(local);
          setStatus(local ? "offline" : "error");
        }
        setError(err.message);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const reload = useCallback(async () => {
    try {
      const raw = await fetchBook(slug);
      setBook(normalizeBook(raw));
      setStatus("ready");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, [slug]);

  return { book, status, error, setBook, reload };
}
