interface PendingVerificationIllustrationProps {
  className?: string;
}

/** Line-art hourglass — matches empty-state illustration style. */
export function PendingVerificationIllustration({
  className,
}: PendingVerificationIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M38 18 L82 18 L68 50 L82 82 L38 82 L52 50 Z"
        stroke="var(--krishi-sun)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M44 24 L76 24 M48 50 L72 50 M44 76 L76 76"
        stroke="var(--krishi-sun)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M54 38 L60 50 L66 38"
        fill="var(--krishi-sun)"
        opacity="0.35"
      />
      <path
        d="M54 62 L60 50 L66 62"
        fill="var(--krishi-mist)"
        opacity="0.6"
      />
      <circle cx="60" cy="50" r="2" fill="var(--krishi-soil)" opacity="0.4" />
      <path
        d="M30 88 Q60 92 90 88"
        stroke="var(--krishi-mist)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
