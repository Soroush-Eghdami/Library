export function Logo({ className = "", wordmark = true }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-6 w-6 shrink-0 text-brass"
      >
        <path
          d="M12 6.4C9.7 4.8 6.8 4.3 3.8 4.9v13.2c3-.6 5.9-.1 8.2 1.5 2.3-1.6 5.2-2.1 8.2-1.5V4.9c-3-.6-5.9-.1-8.2 1.5Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 6.4v13.2"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
      {wordmark && (
        <span className="text-[13px] font-semibold tracking-[0.3em] text-ink">
          BOOKWORM
        </span>
      )}
    </span>
  );
}
