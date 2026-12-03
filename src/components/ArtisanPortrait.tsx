import type { CraftCategory } from '../data/craftData';

interface ArtisanPortraitProps {
  artisanId: string;
  name: string;
  category: CraftCategory;
  size?: 'sm' | 'md' | 'lg';
}

export function ArtisanPortrait({
  artisanId,
  name,
  category,
  size = 'md',
}: ArtisanPortraitProps) {
  const sizeClasses =
    size === 'lg'
      ? 'w-28 h-28 md:w-36 md:h-36'
      : size === 'sm'
        ? 'w-14 h-14'
        : 'w-20 h-20';

  const bgPalette: Record<CraftCategory, string> = {
    Pottery: '#EFE1D0',
    Textiles: '#E5E8DC',
    Embroidery: '#F2E7CF',
    Jewellery: '#EDE1D6',
    Paintings: '#E7E9DE',
    Handicrafts: '#EAE1D4',
  };

  const garmentColor: Record<string, string> = {
    'meena-devi': '#B85C38',
    'rameshbhai-patel': '#526045',
    'asha-ben': '#C68D34',
    'kailash-verma': '#7C4B32',
    'sunita-vayeda': '#8C442B',
    'harishankar-mahato': '#4D392C',
  };

  const isFemale =
    artisanId === 'meena-devi' ||
    artisanId === 'asha-ben' ||
    artisanId === 'sunita-vayeda';

  const clothing = garmentColor[artisanId] || '#B85C38';
  const bg = bgPalette[category];

  return (
    <div
      className={`${sizeClasses} rounded-full overflow-hidden border border-[#DFD2BE] shrink-0 flex items-center justify-center shadow-xs`}
      style={{ backgroundColor: bg }}
      role="img"
      aria-label={`Illustrated editorial portrait of ${name}, ${category} artisan`}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        {/* Subtle regional craft motif arch */}
        <circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke="#3B2A20"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* Craft-specific subtle backdrop emblem */}
        {category === 'Pottery' && (
          <path
            d="M20 90 Q35 60 60 60 Q85 60 100 90"
            fill="none"
            stroke="#B85C38"
            strokeOpacity="0.18"
            strokeWidth="2"
          />
        )}
        {category === 'Textiles' && (
          <path
            d="M18 38 H102 M18 48 H102 M18 58 H102"
            stroke="#7D8B68"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
        )}
        {category === 'Embroidery' && (
          <g stroke="#D4A24C" strokeOpacity="0.25" strokeWidth="1.5" fill="none">
            <polygon points="60,16 66,22 60,28 54,22" />
            <polygon points="28,44 33,49 28,54 23,49" />
            <polygon points="92,44 97,49 92,54 87,49" />
          </g>
        )}

        {/* Shoulders / Draped Shawl or Kurta */}
        <path
          d="M22 118 C24 91, 40 82, 60 82 C80 82, 96 91, 98 118 Z"
          fill={clothing}
        />
        {/* Traditional Shawl / Dupatta fold */}
        {isFemale ? (
          <path
            d="M36 86 Q60 102 86 85 L92 118 L30 118 Z"
            fill="#F8F3EA"
            fillOpacity="0.28"
          />
        ) : (
          <path
            d="M52 82 L60 104 L68 82"
            fill="none"
            stroke="#F8F3EA"
            strokeWidth="2"
            strokeOpacity="0.7"
          />
        )}

        {/* Neck */}
        <rect x="53" y="68" width="14" height="18" rx="6" fill="#C98F6B" />

        {/* Hair / Headwear */}
        {isFemale ? (
          <>
            <path
              d="M37 52 C37 31, 83 31, 83 52 L85 76 C85 80, 79 80, 77 75 L76 52 L44 52 L43 75 C41 80, 35 80, 35 76 Z"
              fill="#2E2018"
            />
            {/* Pallu / Scarf veil gently framing hair */}
            <path
              d="M34 64 C32 40, 44 26, 60 26 C76 26, 88 40, 86 64"
              fill="none"
              stroke={clothing}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            {/* Traditional Pagdi / Turban or Hair */}
            {artisanId === 'rameshbhai-patel' || artisanId === 'kailash-verma' ? (
              <path
                d="M36 47 C36 27, 84 27, 84 47 C84 52, 78 50, 60 49 C42 50, 36 52, 36 47 Z"
                fill={artisanId === 'rameshbhai-patel' ? '#D4A24C' : '#B85C38'}
              />
            ) : (
              <path
                d="M39 50 C39 32, 81 32, 81 50 C76 42, 44 42, 39 50 Z"
                fill="#2E2018"
              />
            )}
          </>
        )}

        {/* Face */}
        <ellipse cx="60" cy="54" rx="18" ry="21" fill="#D59A74" />

        {/* Subtle warm facial features */}
        <path
          d="M49 48 Q53 46 56 48 M64 48 Q67 46 71 48"
          fill="none"
          stroke="#3B2A20"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="53" cy="53" r="1.7" fill="#3B2A20" />
        <circle cx="67" cy="53" r="1.7" fill="#3B2A20" />
        <path
          d="M59.5 53 L58.5 59 L61 60"
          fill="none"
          stroke="#9E6545"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Warm smile */}
        <path
          d="M54 64 Q60 68 66 64"
          fill="none"
          stroke="#3B2A20"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Traditional details: Bindi or Mustache */}
        {isFemale && <circle cx="60" cy="44" r="1.6" fill="#B85C38" />}
        {!isFemale && artisanId === 'rameshbhai-patel' && (
          <path
            d="M53 62 Q60 60 67 62"
            fill="none"
            stroke="#3B2A20"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
}
