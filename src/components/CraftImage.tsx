import { useState } from 'react';

interface CraftImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  fallbackLabel?: string;
}

export function CraftImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  fallbackLabel,
}: CraftImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE7D8] to-[#E5D8C3] text-[#3B2A20] p-6 text-center ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-2 text-[#B85C38]"
        >
          <path
            d="M14 9h12l-1.5 4.5c3.5 2.5 5.5 6 5.5 10.5 0 6-4.5 10-10 10s-10-4-10-10c0-4.5 2-8 5.5-10.5L14 9z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 22c2.5 1.6 5 1.6 7.5 0s5-1.6 7.5 0"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-serif text-sm font-medium text-[#3B2A20]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EFE7D8] ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
        loading="lazy"
      />
    </div>
  );
}
