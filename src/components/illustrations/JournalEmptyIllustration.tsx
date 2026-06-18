interface JournalEmptyIllustrationProps {
  className?: string;
}

export function JournalEmptyIllustration({ className }: JournalEmptyIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <rect
        x="38"
        y="22"
        width="44"
        height="32"
        rx="6"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
      />
      <circle cx="52" cy="36" r="5" stroke="var(--krishi-canopy)" strokeWidth="1.5" />
      <path
        d="M44 48 L76 48"
        stroke="var(--krishi-mist)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M60 54 L60 72"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M60 62 C54 58 50 52 48 46 M60 60 C66 56 70 50 72 44"
        stroke="var(--krishi-sprout)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="60" cy="78" rx="20" ry="6" fill="var(--krishi-mist)" opacity="0.6" />
    </svg>
  );
}
