interface NotFoundIllustrationProps {
  className?: string;
}

export function NotFoundIllustration({ className }: NotFoundIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <ellipse cx="100" cy="148" rx="72" ry="8" fill="var(--krishi-mist)" opacity="0.5" />
      <path
        d="M15 130 Q50 118 85 128 Q120 138 185 125"
        stroke="var(--krishi-mist)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M25 128 Q55 120 80 125"
        stroke="var(--krishi-sprout)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx="78" cy="52" r="16" stroke="var(--krishi-soil)" strokeWidth="2" />
      <path
        d="M64 72 C64 92 70 108 78 118 C86 108 92 92 92 72"
        stroke="var(--krishi-canopy)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M55 92 L50 118 M101 92 L106 116"
        stroke="var(--krishi-canopy)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M68 48 C72 44 80 44 84 48"
        stroke="var(--krishi-soil)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="73" cy="50" r="1.5" fill="var(--krishi-soil)" />
      <circle cx="83" cy="50" r="1.5" fill="var(--krishi-soil)" />
      <path
        d="M74 58 Q78 62 82 58"
        stroke="var(--krishi-soil)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M70 42 L66 36 M86 42 L90 36"
        stroke="var(--krishi-soil)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M118 95 L118 75 C118 62 128 52 142 52 C156 52 166 62 166 75"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 4"
        opacity="0.6"
      />
      <path
        d="M142 52 L142 42 M132 48 L142 38 L152 48"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.4"
      />
      <text
        x="138"
        y="112"
        fill="var(--krishi-mist)"
        fontSize="28"
        fontFamily="system-ui"
        opacity="0.7"
      >
        ?
      </text>
    </svg>
  );
}
