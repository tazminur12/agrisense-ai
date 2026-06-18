interface CropPlanningEmptyIllustrationProps {
  className?: string;
}

export function CropPlanningEmptyIllustration({
  className,
}: CropPlanningEmptyIllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <ellipse
        cx="60"
        cy="78"
        rx="42"
        ry="10"
        fill="var(--krishi-mist)"
        opacity="0.6"
      />
      <path
        d="M35 75 C35 55 45 42 60 42 C75 42 85 55 85 75"
        stroke="var(--krishi-soil)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M60 42 L60 22"
        stroke="var(--krishi-leaf)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M60 30 C52 28 48 22 46 16 M60 26 C68 24 72 18 74 12"
        stroke="var(--krishi-sprout)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="60" cy="48" rx="6" ry="4" fill="var(--krishi-soil)" opacity="0.4" />
      <circle cx="28" cy="62" r="2" fill="var(--krishi-sprout)" opacity="0.5" />
      <circle cx="92" cy="58" r="2.5" fill="var(--krishi-sprout)" opacity="0.4" />
    </svg>
  );
}
