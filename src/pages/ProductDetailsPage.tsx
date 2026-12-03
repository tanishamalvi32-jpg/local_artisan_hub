import { useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, MapPin, MessageSquare } from 'lucide-react';
import { ARTISANS, PRODUCTS } from '../data/craftData';
import { CraftImage } from '../components/CraftImage';
import { ArtisanPortrait } from '../components/ArtisanPortrait';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailsPageProps {
  productId: string;
  onBackToExplore: () => void;
  onViewArtisan: (artisanId: string) => void;
  onViewProduct: (productId: string) => void;
  onEnquire: (productName: string, artisanName: string) => void;
}

export function ProductDetailsPage({
  productId,
  onBackToExplore,
  onViewArtisan,
  onViewProduct,
  onEnquire,
}: ProductDetailsPageProps) {
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
  const artisan =
    ARTISANS.find((a) => a.id === product.artisanId) ?? ARTISANS[0];

  const [selectedThumbIndex, setSelectedThumbIndex] = useState(0);

  const activeImage =
    product.galleryImages[selectedThumbIndex] ?? product.galleryImages[0];

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.artisanId === artisan.id || p.category === product.category)
  ).slice(0, 3);

  return (
    <div className="paper-grain min-h-[75vh] py-8 sm:py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <button
            type="button"
            onClick={onBackToExplore}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#665144] hover:text-[#B85C38] cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Explore Crafts</span>
          </button>
        </nav>

        {/* Two-Column Product Showcase */}
        <div className="bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Main Image + Thumbnails */}
            <div className="lg:col-span-6 space-y-4">
              <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#E3D8C6] bg-[#EFE7D8]">
                <CraftImage
                  src={activeImage.src}
                  alt={activeImage.caption}
                  wrapperClassName="w-full h-full"
                  className={`w-full h-full object-cover transition-all duration-300 ${activeImage.focusClass}`}
                  fallbackLabel={product.name}
                />
              </div>

              <p className="text-xs font-serif italic text-[#665144]">
                {activeImage.caption}
              </p>

              {/* Thumbnails */}
              <div className="flex items-center gap-3 pt-1">
                {product.galleryImages.map((img, index) => {
                  const isSelected = selectedThumbIndex === index;
                  return (
                    <button
                      key={`${product.id}-thumb-${index}`}
                      type="button"
                      onClick={() => setSelectedThumbIndex(index)}
                      aria-label={`View photo ${index + 1}: ${img.caption}`}
                      aria-pressed={isSelected}
                      className={`w-24 aspect-[4/3] rounded-md overflow-hidden border-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'border-[#B85C38] shadow-xs'
                          : 'border-[#E3D8C6] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <CraftImage
                        src={img.src}
                        alt={img.caption}
                        wrapperClassName="w-full h-full"
                        className={`w-full h-full object-cover ${img.focusClass}`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Product Information & Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                {/* Zero-pill quiet metadata */}
                <div className="flex items-center gap-2 text-xs font-medium text-[#7D8B68] mb-2">
                  <span>{product.category}</span>
                  <span aria-hidden="true" className="text-[#3B2A20]/30">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#665144]">
                    <MapPin className="w-3.5 h-3.5 text-[#B85C38]" aria-hidden="true" />
                    {product.location}
                  </span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2A20] leading-tight">
                  {product.name}
                </h1>

                <p className="mt-2 text-sm text-[#665144]">
                  Made by{' '}
                  <button
                    type="button"
                    onClick={() => onViewArtisan(artisan.id)}
                    className="font-semibold text-[#3B2A20] hover:text-[#B85C38] underline decoration-[#E3D8C6] underline-offset-4 cursor-pointer transition-colors"
                  >
                    {artisan.name}
                  </button>
                </p>
              </div>

              <p className="text-base text-[#3B2A20]/90 leading-relaxed">
                {product.description}
              </p>

              {/* Artisan & Craft Specifications */}
              <dl className="border-t border-b border-[#E3D8C6] divide-y divide-[#EFE7D8] text-sm">
                <div className="py-3 grid grid-cols-3 gap-4">
                  <dt className="font-medium text-[#665144]">Artisan</dt>
                  <dd className="col-span-2 font-medium text-[#3B2A20]">
                    {artisan.name}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-3 gap-4">
                  <dt className="font-medium text-[#665144]">Craft</dt>
                  <dd className="col-span-2 text-[#3B2A20] inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#B85C38]" aria-hidden="true" />
                    {artisan.craft}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-3 gap-4">
                  <dt className="font-medium text-[#665144]">Location</dt>
                  <dd className="col-span-2 text-[#3B2A20]">{product.location}</dd>
                </div>
                <div className="py-3 grid grid-cols-3 gap-4">
                  <dt className="font-medium text-[#665144]">Materials</dt>
                  <dd className="col-span-2 text-[#665144] leading-relaxed">
                    {product.materialsAndTechnique}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-3 gap-4">
                  <dt className="font-medium text-[#665144]">Dimensions</dt>
                  <dd className="col-span-2 text-[#3B2A20] tabular-nums">
                    {product.dimensions}
                  </dd>
                </div>
              </dl>

              {/* Primary and Secondary Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onEnquire(product.name, artisan.name)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-medium rounded-md bg-[#B85C38] text-white hover:bg-[#9A4828] cursor-pointer transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire About This Product</span>
                </button>
                <button
                  type="button"
                  onClick={() => onViewArtisan(artisan.id)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-medium rounded-md border border-[#3B2A20] text-[#3B2A20] hover:bg-[#EFE7D8] cursor-pointer transition-colors duration-150 whitespace-nowrap"
                >
                  <span>View Artisan Profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Compact Maker Card Preview */}
              <div className="pt-2 flex items-center gap-4 bg-[#F8F3EA] border border-[#E3D8C6] rounded-lg p-4">
                <ArtisanPortrait
                  artisanId={artisan.id}
                  name={artisan.name}
                  category={artisan.category}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-serif font-semibold text-[#3B2A20]">
                    {artisan.name}
                  </p>
                  <p className="text-xs text-[#665144] line-clamp-2 mt-0.5">
                    {artisan.shortDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-14 sm:mt-16">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3B2A20] mb-6">
              More Handmade Creations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onViewProduct={onViewProduct}
                  onViewArtisan={onViewArtisan}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
