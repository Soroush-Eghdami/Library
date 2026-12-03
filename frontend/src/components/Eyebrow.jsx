export default function Eyebrow({ children, className = "" }) {
  return (
    <p
      className={`text-[11px] font-medium uppercase tracking-[0.28em] text-brass ${className}`}
    >
      {children}
    </p>
  );
}
