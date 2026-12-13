export function Logo({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="4" />
      <path
        d="M17.5 40H12v-6l6-2 5-7h16l7 7 5.5 1.5V40h-5M37.5 40h-12"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18 32h28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M31 25v7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="21.5" cy="40" r="4" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="42.5" cy="40" r="4" stroke="currentColor" strokeWidth="3.5" />
    </svg>
  );
}
