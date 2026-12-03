import { useEffect } from "react";

const base = "Book-worm — A library for curious minds";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Book-worm` : base;
  }, [title]);
}
