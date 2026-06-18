"use client";

function FooterWaveDivider() {
  return (
    <div
      aria-hidden
      className="pointer-events-none -mt-px text-krishi-rice dark:text-krishi-dark-bg"
    >
      <svg
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-8 w-full sm:h-10"
        preserveAspectRatio="none"
      >
        <path
          d="M0 24C120 8 240 40 360 24C480 8 600 40 720 24C840 8 960 40 1080 24C1200 8 1320 40 1440 24V48H0V24Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

export { FooterWaveDivider };
