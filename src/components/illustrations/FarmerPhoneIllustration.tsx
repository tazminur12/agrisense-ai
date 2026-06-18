interface FarmerPhoneIllustrationProps {
  className?: string;
}

export function FarmerPhoneIllustration({ className }: FarmerPhoneIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <ellipse cx="100" cy="145" rx="70" ry="8" fill="var(--krishi-mist)" opacity="0.5" />
      <path
        d="M40 130 Q60 90 100 95 Q140 100 160 130"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.4"
      />
      <circle cx="85" cy="55" r="18" stroke="var(--krishi-soil)" strokeWidth="2" />
      <path
        d="M70 78 C70 95 78 110 85 120 C92 110 100 95 100 78"
        stroke="var(--krishi-canopy)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M60 95 L55 120 M110 95 L115 118"
        stroke="var(--krishi-canopy)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="118"
        y="48"
        width="36"
        height="58"
        rx="6"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
        fill="var(--krishi-rice)"
      />
      <rect x="124" y="56" width="24" height="36" rx="2" fill="var(--krishi-sprout)" opacity="0.3" />
      <path
        d="M130 62 L142 72 L130 82"
        stroke="var(--krishi-canopy)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="136" cy="98" r="3" fill="var(--krishi-leaf)" />
      <path
        d="M30 125 Q50 115 70 125"
        stroke="var(--krishi-sprout)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
