import { Search, X } from 'lucide-react';
import {
  ARTISANS,
  CRAFT_CATEGORIES,
  type CraftCategory,
  type RegionFilter,
} from '../data/craftData';
import { ArtisanCard } from '../components/ArtisanCard';

interface ArtisansPageProps {
  selectedCraft: CraftCategory | 'All';
  selectedRegion: RegionFilter;
  searchQuery: string;
  onCraftChange: (craft: CraftCategory | 'All') => void;
  onRegionChange: (region: RegionFilter) => void;
  onSearchChange: (query: string) => void;
  onViewProfile: (artisanId: string) => void;
}

export function ArtisansPage({
  selectedCraft,
  selectedRegion,
  searchQuery,
  onCraftChange,
  onRegionChange,
  onSearchChange,
  onViewProfile,
}: ArtisansPageProps) {
  const craftFilters: (CraftCategory | 'All')[] = [
    'All',
    ...CRAFT_CATEGORIES.map((c) => c.name),
  ];

  const regionFilters: RegionFilter[] = [
    'All',
    'Gujarat',
    'Rajasthan',
    'Maharashtra',
    'Other regions',
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredArtisans = ARTISANS.filter((artisan) => {
    const matchesCraft =
      selectedCraft === 'All' || artisan.category === selectedCraft;
    const matchesRegion =
      selectedRegion === 'All' || artisan.region === selectedRegion;

    if (!matchesCraft || !matchesRegion) return false;
    if (!normalizedQuery) return true;

    return (
      artisan.name.toLowerCase().includes(normalizedQuery) ||
      artisan.craft.toLowerCase().includes(normalizedQuery) ||
      artisan.category.toLowerCase().includes(normalizedQuery) ||
      artisan.location.toLowerCase().includes(normalizedQuery) ||
      artisan.shortDescription.toLowerCase().includes(normalizedQuery)
    );
  });

  const handleReset = () => {
    onCraftChange('All');
    onRegionChange('All');
    onSearchChange('');
  };

  return (
    <div className="paper-grain min-h-[70vh]">
      {/* Page Header */}
      <section className="bg-[#FFFDF9] border-b border-[#E3D8C6] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#B85C38] mb-2">
              Meet the Artisans
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3B2A20] leading-tight">
              Meet the Makers
            </h1>
            <p className="text-base sm:text-lg text-[#665144] mt-3 leading-relaxed">
              Explore the people and skills behind the handmade products.
            </p>
          </div>

          {/* Search & Filters */}
          <div className="mt-8 space-y-5">
            <div className="relative max-w-xl">
              <label htmlFor="artisan-search" className="sr-only">
                Search artisans or crafts
              </label>
              <Search
                className="w-4 h-4 text-[#665144] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="artisan-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search artisans or crafts..."
                className="w-full pl-10 pr-10 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] placeholder:text-[#665144]/70 focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear artisan search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#665144] hover:text-[#3B2A20] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
              {/* Craft Filter */}
              <div className="lg:col-span-7 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#665144]">
                  Craft
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filter artisans by craft"
                >
                  {craftFilters.map((craft) => {
                    const isActive = selectedCraft === craft;
                    return (
                      <button
                        key={craft}
                        type="button"
                        onClick={() => onCraftChange(craft)}
                        aria-pressed={isActive}
                        className={`px-3.5 py-1.5 text-sm font-medium rounded-md border cursor-pointer transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-[#3B2A20] text-[#F8F3EA] border-[#3B2A20]'
                            : 'bg-[#F8F3EA] text-[#3B2A20] border-[#E3D8C6] hover:bg-[#EFE7D8]'
                        }`}
                      >
                        {craft}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Location Filter */}
              <div className="lg:col-span-5 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#665144]">
                  Location
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filter artisans by region"
                >
                  {regionFilters.map((region) => {
                    const isActive = selectedRegion === region;
                    return (
                      <button
                        key={region}
                        type="button"
                        onClick={() => onRegionChange(region)}
                        aria-pressed={isActive}
                        className={`px-3.5 py-1.5 text-sm font-medium rounded-md border cursor-pointer transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-[#B85C38] text-white border-[#B85C38]'
                            : 'bg-[#F8F3EA] text-[#3B2A20] border-[#E3D8C6] hover:bg-[#EFE7D8]'
                        }`}
                      >
                        {region}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artisan Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6 text-sm text-[#665144]">
            <p className="tabular-nums">
              Showing{' '}
              <span className="font-semibold text-[#3B2A20]">
                {filteredArtisans.length}
              </span>{' '}
              {filteredArtisans.length === 1 ? 'artisan' : 'artisans'}
            </p>
            {(selectedCraft !== 'All' ||
              selectedRegion !== 'All' ||
              searchQuery) && (
              <button
                type="button"
                onClick={handleReset}
                className="text-sm font-medium text-[#B85C38] hover:text-[#9A4828] cursor-pointer underline underline-offset-2"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredArtisans.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArtisans.map((artisan) => (
                <ArtisanCard
                  key={artisan.id}
                  artisan={artisan}
                  onViewProfile={onViewProfile}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-12 text-center max-w-lg mx-auto">
              <h2 className="font-serif text-2xl font-semibold text-[#3B2A20] mb-2">
                No artisans found. Try another search.
              </h2>
              <p className="text-sm text-[#665144] mb-6">
                Try searching by name, craft (Pottery, Textiles), or region
                (Kutch, Patan, Rajasthan).
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 text-sm font-medium rounded-md bg-[#B85C38] text-white hover:bg-[#9A4828] cursor-pointer transition-colors"
              >
                Show All Artisans
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
