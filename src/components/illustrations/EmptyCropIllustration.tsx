interface EmptyCropIllustrationProps {
  className?: string;
}

export function EmptyCropIllustration({ className }: EmptyCropIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M60 85 C45 85 35 75 35 60 L35 50 C35 35 45 25 60 25 C75 25 85 35 85 50 L85 60 C85 75 75 85 60 85Z"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M60 25 C60 15 55 8 48 5 M60 25 C60 15 65 8 72 5"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M60 50 L60 70 M50 58 L70 58"
        stroke="var(--krishi-sprout)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <circle cx="30" cy="40" r="3" fill="var(--krishi-sprout)" opacity="0.5" />
      <circle cx="90" cy="45" r="2" fill="var(--krishi-sprout)" opacity="0.5" />
      <path
        d="M20 80 Q40 70 60 80 T100 80"
        stroke="var(--krishi-mist)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
