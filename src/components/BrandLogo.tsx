interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Minimalist pottery vessel silhouette */}
      <path
        d="M11 6.5H21L19.4 10.2C22.4 12.1 24 15.1 24 18.7C24 23.8 20.5 27 16 27C11.5 27 8 23.8 8 18.7C8 15.1 9.6 12.1 12.6 10.2L11 6.5Z"
        stroke={inverted ? '#F8F3EA' : '#3B2A20'}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Rim highlight */}
      <path
        d="M10.2 6.5H21.8"
        stroke={inverted ? '#D4A24C' : '#B85C38'}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Woven thread / craft diamond motif */}
      <path
        d="M16 14.2L19.6 18L16 21.8L12.4 18L16 14.2Z"
        stroke={inverted ? '#D4A24C' : '#B85C38'}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle
        cx="16"
        cy="18"
        r="1.2"
        fill={inverted ? '#F8F3EA' : '#3B2A20'}
      />
    </svg>
  );
}
