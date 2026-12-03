import { ArrowRight, Compass, MapPin } from 'lucide-react';
import type { Artisan } from '../data/craftData';
import { ArtisanPortrait } from './ArtisanPortrait';

interface ArtisanCardProps {
  artisan: Artisan;
  onViewProfile: (artisanId: string) => void;
}

export function ArtisanCard({ artisan, onViewProfile }: ArtisanCardProps) {
  return (
    <article className="group bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-6 flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start gap-4 mb-4">
        <ArtisanPortrait
          artisanId={artisan.id}
          name={artisan.name}
          category={artisan.category}
          size="md"
        />
        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="font-serif text-xl font-semibold text-[#3B2A20] leading-snug">
            {artisan.name}
          </h3>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#B85C38]">
            <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{artisan.craft}</span>
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#665144]">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#7D8B68]" aria-hidden="true" />
            <span>{artisan.location}</span>
          </p>
        </div>
      </div>

      <p className="text-sm text-[#665144] leading-relaxed mb-5 flex-1">
        {artisan.shortDescription}
      </p>

      <div className="pt-4 border-t border-[#EFE7D8] flex items-center justify-between gap-3">
        <span className="text-xs text-[#665144] tabular-nums">
          {artisan.experienceYears} years experience
        </span>
        <button
          type="button"
          onClick={() => onViewProfile(artisan.id)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md border border-[#3B2A20] text-[#3B2A20] hover:bg-[#EFE7D8] cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <span>View Profile</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
