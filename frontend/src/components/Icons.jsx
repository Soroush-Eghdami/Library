const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function ArrowRight({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function ArrowUpRight({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base}>
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

export function Play({ className = "h-3 w-3" }) {
  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden="true">
      <path d="M3.5 2.2v7.6L10 6z" fill="currentColor" />
    </svg>
  );
}

export function Search({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base}>
      <circle cx="7" cy="7" r="4.4" />
      <path d="m10.3 10.3 3 3" />
    </svg>
  );
}

export function Menu({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 20 20" className={className} {...base}>
      <path d="M3 6h14M3 13h14" />
    </svg>
  );
}

export function Close({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 20 20" className={className} {...base}>
      <path d="m5 5 10 10M15 5 5 15" />
    </svg>
  );
}

export function Eye({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 18 18" className={className} {...base}>
      <path d="M1.8 9S4.3 4.3 9 4.3 16.2 9 16.2 9 13.7 13.7 9 13.7 1.8 9 1.8 9Z" />
      <circle cx="9" cy="9" r="2.1" />
    </svg>
  );
}

export function EyeOff({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 18 18" className={className} {...base}>
      <path d="M2.4 2.4 15.6 15.6M7.3 4.6A8.9 8.9 0 0 1 9 4.3c4.7 0 7.2 4.7 7.2 4.7a13 13 0 0 1-2.4 3M10.7 13.4A8.9 8.9 0 0 1 9 13.7C4.3 13.7 1.8 9 1.8 9a13 13 0 0 1 3.3-3.7" />
    </svg>
  );
}

export function Check({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base}>
      <path d="m3 8.5 3.2 3.2L13 5" />
    </svg>
  );
}

export function Shuffle({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base}>
      <path d="M2 4h2.2c3.5 0 4.1 8 7.6 8H14M11.5 9.5 14 12l-2.5 2.5M2 12h2.2c1.3 0 2.2-1.1 3.1-2.4M9.3 5.5c.6-.9 1.3-1.5 2.5-1.5H14M11.5 1.5 14 4l-2.5 2.5" />
    </svg>
  );
}

export function Sparkle({ className = "h-3 w-3" }) {
  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden="true">
      <path
        d="M6 0.8 7.2 4.8 11.2 6 7.2 7.2 6 11.2 4.8 7.2 0.8 6 4.8 4.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ChevronDown({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 16 16" className={className} {...base}>
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}
