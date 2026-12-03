import { useCallback, useEffect, useRef, useState } from "react";
import { BOOKS } from "../data/books";
import { listBooks } from "../lib/api";
import { normalizeBooks } from "../lib/normalize";

/**
 * Fetches the shelf from Django, but starts with the bundled books so the page
 * never flashes empty. If the API is down, `status` becomes "offline" and the
 * local shelf stays visible.
 */
export default function useBooks({ initial = BOOKS } = {}) {
  const [books, setBooks] = useState(initial);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const data = await listBooks();
      if (!mounted.current) return;
      setBooks(normalizeBooks(data));
      setStatus("ready");
      setError("");
    } catch (err) {
      if (!mounted.current) return;
      setStatus("offline");
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { books, status, error, reload: load };
}
