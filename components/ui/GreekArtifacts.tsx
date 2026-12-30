import React, { useId } from "react";

interface ArtifactProps {
  className?: string;
}

/** Delicate classical laurel branch */
export function LaurelSprig({ className = "w-14 h-7" }: ArtifactProps) {
  return (
    <svg
      viewBox="0 0 64 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6 21C18 19 36 14 56 6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M14 19C12 14 14 10 19 9C19 14 17 17 14 19Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M25 16C23 11 26 7 31 6C30 11 28 14 25 16Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M37 12C36 7 39 4 44 3C42 8 40 10 37 12Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M22 18C26 22 30 23 33 20C29 18 26 17 22 18Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M35 14C39 18 43 18 46 15C42 13 39 13 35 14Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Minimalist Ionic volute column capital */
export function IonicCapital({ className = "w-8 h-8" }: ArtifactProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 10H31"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M8 10C5.5 10 4 12 4 14.5C4 16.8 5.8 18.5 8 18.5C9.8 18.5 11 17.2 11 15.6C11 14.3 10 13.4 8.8 13.4"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M28 10C30.5 10 32 12 32 14.5C32 16.8 30.2 18.5 28 18.5C26.2 18.5 25 17.2 25 15.6C25 14.3 26 13.4 27.2 13.4"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M11 14H25M12 18V31M18 18V31M24 18V31"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Hairline Greek key (meander) border motif */
export function MeanderKey({ className = "w-16 h-4" }: ArtifactProps) {
  return (
    <svg
      viewBox="0 0 80 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 16H14V4H6V11H10M20 16H32V4H24V11H28M38 16H50V4H42V11H46M56 16H68V4H60V11H64M74 16H78"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Fine-line classical Greek amphora */
export function AmphoraLine({ className = "w-6 h-8" }: ArtifactProps) {
  return (
    <svg
      viewBox="0 0 28 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 5H18M11 5L12 10C8 13 7 18 8 24C9 28 11 31 14 31C17 31 19 28 20 24C21 18 20 13 16 10L17 5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 8C7 8 5 11 6 15C6.5 17 8 18 9 18M17 8C21 8 23 11 22 15C21.5 17 20 18 19 18"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M10 33H18M8.5 19.5H19.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Repeating thin Greek meander (key) border strip */
export function MeanderBorder({ className = "w-full h-[10px] block" }: ArtifactProps) {
  const patternId = useId();
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="100%"
      height="10"
    >
      <defs>
        <pattern
          id={patternId}
          width="20"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 8H14V2H5V6H10V4H7M14 8H20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </pattern>
      </defs>
      <rect width="100%" height="10" fill={`url(#${patternId})`} />
    </svg>
  );
}

/** Minimalist Delphic sunburst ornament */
export function DelphicSun({ className = "w-5 h-5" }: ArtifactProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M12 2V6M12 18V22M2 12H6M18 12H22M4.9 4.9L7.8 7.8M16.2 16.2L19.1 19.1M19.1 4.9L16.2 7.8M7.8 16.2L4.9 19.1"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
