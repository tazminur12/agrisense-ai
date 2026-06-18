interface MaintenanceIllustrationProps {
  className?: string;
}

export function MaintenanceIllustration({ className }: MaintenanceIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <ellipse cx="100" cy="148" rx="80" ry="8" fill="var(--krishi-mist)" opacity="0.5" />
      <path
        d="M10 130 Q60 110 100 125 Q140 140 190 118"
        stroke="var(--krishi-mist)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 128 Q70 118 100 122 Q130 126 180 115"
        stroke="var(--krishi-sprout)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M100 125 L100 72"
        stroke="var(--krishi-soil)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M100 95 C88 88 78 78 72 66 M100 90 C112 82 122 72 128 60"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
        strokeLinecap="round"
        className="motion-safe:origin-[100px_95px] motion-safe:animate-[gentle-sway_4s_ease-in-out_infinite]"
      />
      <path
        d="M100 72 C92 58 88 42 92 28 C96 14 104 8 100 4 C96 8 92 18 94 32 C96 46 98 58 100 72Z"
        fill="var(--krishi-sprout)"
        opacity="0.35"
        className="motion-safe:origin-[100px_72px] motion-safe:animate-[gentle-grow_5s_ease-in-out_infinite]"
      />
      <circle cx="55" cy="108" r="4" fill="var(--krishi-sun)" opacity="0.5" />
      <circle cx="145" cy="100" r="3" fill="var(--krishi-sun)" opacity="0.4" />
      <path
        d="M40 118 L48 110 M152 112 L160 104"
        stroke="var(--krishi-leaf)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <rect
        x="130"
        y="108"
        width="36"
        height="22"
        rx="4"
        stroke="var(--krishi-canopy)"
        strokeWidth="1.5"
        fill="var(--krishi-rice)"
        opacity="0.8"
      />
      <path
        d="M138 118 L158 118 M138 122 L152 122"
        stroke="var(--krishi-leaf)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}
