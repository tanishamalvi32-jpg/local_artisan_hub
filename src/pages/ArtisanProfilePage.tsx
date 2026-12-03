import { ArrowLeft, Compass, MapPin, MessageSquare } from 'lucide-react';
import { ARTISANS, PRODUCTS } from '../data/craftData';
import { ArtisanPortrait } from '../components/ArtisanPortrait';
import { CraftImage } from '../components/CraftImage';
import { ProductCard } from '../components/ProductCard';

interface ArtisanProfilePageProps {
  artisanId: string;
  onBackToArtisans: () => void;
  onViewProduct: (productId: string) => void;
  onEnquire: (productName: string, artisanName: string) => void;
}

export function ArtisanProfilePage({
  artisanId,
  onBackToArtisans,
  onViewProduct,
  onEnquire,
}: ArtisanProfilePageProps) {
  const artisan = ARTISANS.find((a) => a.id === artisanId) ?? ARTISANS[0];
  const artisanProducts = PRODUCTS.filter((p) => p.artisanId === artisan.id);

  return (
    <div className="paper-grain min-h-[75vh] py-8 sm:py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <button
            type="button"
            onClick={onBackToArtisans}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#665144] hover:text-[#B85C38] cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Artisans</span>
          </button>
        </nav>

        {/* Top Section: Artisan Header + Workshop Photograph */}
        <section className="bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg overflow-hidden mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Identity */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <ArtisanPortrait
                  artisanId={artisan.id}
                  name={artisan.name}
                  category={artisan.category}
                  size="lg"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#B85C38] mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      {artisan.craft}
                    </span>
                    <span aria-hidden="true" className="text-[#3B2A20]/30">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#665144]">
                      <MapPin className="w-3.5 h-3.5 text-[#7D8B68]" aria-hidden="true" />
                      {artisan.location}
                    </span>
                  </div>

                  <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2A20] leading-tight">
                    {artisan.name}
                  </h1>
                  <p className="text-sm text-[#665144] mt-1 tabular-nums">
                    {artisan.experienceYears} years of traditional practice
                  </p>
                </div>
              </div>

              <p className="text-base text-[#3B2A20]/90 leading-relaxed pt-2 border-t border-[#EFE7D8]">
                {artisan.intro}
              </p>

              {artisanProducts[0] && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onEnquire(artisanProducts[0].name, artisan.name)
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-md bg-[#B85C38] text-white hover:bg-[#9A4828] cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Enquire About {artisan.name}&apos;s Craft</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right Workshop Photo */}
            <div className="lg:col-span-6 min-h-[260px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-[#E3D8C6]">
              <CraftImage
                src={artisan.workshopImage}
                alt={`${artisan.craft} workshop by ${artisan.name} in ${artisan.location}`}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Story & Craft Details */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          {/* About the Artisan */}
          <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#3B2A20]">
              About the Artisan
            </h2>
            <p className="text-sm sm:text-base text-[#665144] leading-relaxed">
              {artisan.biography}
            </p>
          </div>

          {/* Their Craft Breakdown */}
          <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#3B2A20] mb-5">
              Their Craft
            </h2>
            <dl className="divide-y divide-[#EFE7D8] text-sm sm:text-base">
              <div className="pb-4 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
                <dt className="font-medium text-[#3B2A20]">What They Make</dt>
                <dd className="sm:col-span-2 text-[#665144] leading-relaxed">
                  {artisan.craftDetails.whatTheyMake}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
                <dt className="font-medium text-[#3B2A20]">
                  Traditional Techniques
                </dt>
                <dd className="sm:col-span-2 text-[#665144] leading-relaxed">
                  {artisan.craftDetails.techniques}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
                <dt className="font-medium text-[#3B2A20]">Materials Used</dt>
                <dd className="sm:col-span-2 text-[#665144] leading-relaxed">
                  {artisan.craftDetails.materials}
                </dd>
              </div>
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
                <dt className="font-medium text-[#3B2A20]">Inspiration</dt>
                <dd className="sm:col-span-2 text-[#665144] leading-relaxed">
                  {artisan.craftDetails.inspiration}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Products by this Artisan */}
        <section>
          <div className="mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3B2A20]">
              Products by {artisan.name}
            </h2>
            <p className="text-sm text-[#665144] mt-1">
              Click any piece to inspect details or send a product enquiry.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {artisanProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={onViewProduct}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
