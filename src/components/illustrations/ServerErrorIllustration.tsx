interface ServerErrorIllustrationProps {
  className?: string;
}

export function ServerErrorIllustration({ className }: ServerErrorIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <ellipse cx="60" cy="88" rx="28" ry="6" fill="var(--krishi-mist)" opacity="0.6" />
      <path
        d="M38 70 L38 48 C38 36 48 28 60 28 C72 28 82 36 82 48 L82 70"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M34 70 L86 70"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M48 52 L52 58 M72 52 L68 58"
        stroke="var(--krishi-canopy)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M52 78 L60 72 L68 78"
        stroke="var(--krishi-sprout)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 40 L48 36 M76 40 L72 36"
        stroke="var(--krishi-sprout)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M42 58 L46 62 M78 58 L74 62"
        stroke="var(--krishi-mist)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M60 22 C58 16 54 12 48 10 M60 22 C62 16 66 12 72 10"
        stroke="var(--krishi-sprout)"
        strokeWidth="2"
        strokeLinecap="round"
        className="motion-safe:origin-bottom motion-safe:animate-[gentle-sway_3s_ease-in-out_infinite]"
      />
      <path
        d="M56 48 L64 56 M64 48 L56 56"
        stroke="var(--krishi-sun)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
