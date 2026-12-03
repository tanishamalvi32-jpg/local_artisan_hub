import {
  ArrowRight,
  EyeOff,
  HandHeart,
  History,
  MapPin,
  Users,
} from 'lucide-react';
import {
  ARTISANS,
  CRAFT_CATEGORIES,
  CRAFT_IMAGES,
  PRODUCTS,
  type CraftCategory,
} from '../data/craftData';
import type { PageRoute } from '../components/Navbar';
import { CraftImage } from '../components/CraftImage';
import { ArtisanCard } from '../components/ArtisanCard';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (category: CraftCategory) => void;
  onViewProduct: (productId: string) => void;
  onViewArtisan: (artisanId: string) => void;
}

export function HomePage({
  onNavigate,
  onSelectCategory,
  onViewProduct,
  onViewArtisan,
}: HomePageProps) {
  // Select 4 featured artisans and 6 featured products (1 per craft category)
  const featuredArtisans = ARTISANS.slice(0, 4);
  const featuredProducts = [
    PRODUCTS[0], // Hand-painted Clay Pot
    PRODUCTS[2], // Patan Double-Ikat Silk Stole
    PRODUCTS[4], // Kutchi Mirror-Work Cushion Cover
    PRODUCTS[6], // Oxidized Silver Filigree Jhumkas
    PRODUCTS[8], // Mithila Tree-of-Life Folk Painting
    PRODUCTS[10], // Hand-Carved Sheesham Keepsake Box
  ];

  const howItWorksSteps = [
    {
      step: '01',
      title: 'Artisan Joins',
      description:
        'The artisan creates a profile and shares information about their craft.',
    },
    {
      step: '02',
      title: 'Craft is Showcased',
      description:
        'Products and artisan stories are displayed on the platform.',
    },
    {
      step: '03',
      title: 'Customer Discovers',
      description:
        'Customers browse categories and discover artisans and products.',
    },
    {
      step: '04',
      title: 'Customer Enquires',
      description:
        'The customer sends an enquiry and can connect with the artisan.',
    },
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative paper-grain border-b border-[#E3D8C6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Value Proposition */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-medium tracking-widest uppercase text-[#B85C38]">
                Bridging Rural Craftsmanship with New Opportunities
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#3B2A20] leading-[1.12] tracking-tight">
                Discover Handmade. Discover the Artisan.
              </h1>

              <p className="text-base sm:text-lg text-[#665144] leading-relaxed max-w-xl">
                LOCAL ARTISAN HUB brings rural artisans and curious customers
                closer together by giving traditional craftsmanship a digital
                space to be discovered, appreciated and explored.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('explore')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-medium rounded-md bg-[#B85C38] text-white hover:bg-[#9A4828] cursor-pointer transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Explore Crafts</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('artisans')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-medium rounded-md border border-[#3B2A20] text-[#3B2A20] hover:bg-[#EFE7D8] cursor-pointer transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Meet the Artisans</span>
                </button>
              </div>
            </div>

            {/* Right Column: Warm Authentic Craft Collage */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-3 sm:gap-4">
                <div className="col-span-7 space-y-3 sm:space-y-4">
                  <div className="rounded-lg overflow-hidden border border-[#E3D8C6] shadow-sm aspect-[4/3]">
                    <CraftImage
                      src={CRAFT_IMAGES.pottery}
                      alt="Hand-painted Kutch terracotta clay pottery in sunlight"
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-lg overflow-hidden border border-[#E3D8C6] shadow-sm aspect-[16/10]">
                    <CraftImage
                      src={CRAFT_IMAGES.embroidery}
                      alt="Kutchi mirror-work hand embroidery stitched on cotton"
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="col-span-5 flex flex-col gap-3 sm:gap-4 pt-6">
                  <div className="rounded-lg overflow-hidden border border-[#E3D8C6] shadow-sm aspect-[4/5]">
                    <CraftImage
                      src={CRAFT_IMAGES.textiles}
                      alt="Handwoven Patan textiles draped over wooden loom"
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover object-left"
                    />
                  </div>
                  <div className="rounded-lg overflow-hidden border border-[#E3D8C6] shadow-sm aspect-[4/3]">
                    <CraftImage
                      src={CRAFT_IMAGES.handicrafts}
                      alt="Hand-carved wooden box and woven bamboo craft"
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. HERO SMALL INFORMATION STRIP */}
          <div className="mt-12 sm:mt-14 pt-8 border-t border-[#E3D8C6] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-md bg-[#EFE7D8] border border-[#E3D8C6] flex items-center justify-center text-[#B85C38] shrink-0">
                <HandHeart className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-base font-semibold text-[#3B2A20]">
                  Handmade
                </h2>
                <p className="text-sm text-[#665144] mt-0.5 leading-relaxed">
                  Authentic products created by skilled artisans.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-md bg-[#EFE7D8] border border-[#E3D8C6] flex items-center justify-center text-[#7D8B68] shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-base font-semibold text-[#3B2A20]">
                  Local
                </h2>
                <p className="text-sm text-[#665144] mt-0.5 leading-relaxed">
                  Discover craftsmanship from rural communities.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-md bg-[#EFE7D8] border border-[#E3D8C6] flex items-center justify-center text-[#D4A24C] shrink-0">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-base font-semibold text-[#3B2A20]">
                  Connected
                </h2>
                <p className="text-sm text-[#665144] mt-0.5 leading-relaxed">
                  Create meaningful connections between artisans and customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY LOCAL ARTISAN HUB? */}
      <section className="py-16 sm:py-20 bg-[#FFFDF9] border-b border-[#E3D8C6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-medium tracking-widest uppercase text-[#7D8B68] mb-2">
              Why LOCAL ARTISAN HUB?
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2A20] leading-tight mb-4">
              Craftsmanship Deserves to Be Discovered
            </h2>
            <p className="text-base text-[#665144] leading-relaxed">
              Across rural communities, skilled artisans continue to create
              unique handmade products and preserve traditional techniques.
              However, many have limited visibility beyond their local markets.
              LOCAL ARTISAN HUB creates a simple digital space where their work
              can be showcased and discovered by a wider audience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F8F3EA] border border-[#E3D8C6] rounded-lg p-6 sm:p-7">
              <div className="w-10 h-10 rounded-md bg-[#FFFDF9] border border-[#E3D8C6] flex items-center justify-center text-[#B85C38] mb-4">
                <EyeOff className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#3B2A20] mb-2">
                Limited Visibility
              </h3>
              <p className="text-sm text-[#665144] leading-relaxed">
                Many artisans depend mainly on local markets and word-of-mouth.
              </p>
            </div>

            <div className="bg-[#F8F3EA] border border-[#E3D8C6] rounded-lg p-6 sm:p-7">
              <div className="w-10 h-10 rounded-md bg-[#FFFDF9] border border-[#E3D8C6] flex items-center justify-center text-[#D4A24C] mb-4">
                <History className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#3B2A20] mb-2">
                Traditional Skills
              </h3>
              <p className="text-sm text-[#665144] leading-relaxed">
                Unique craft traditions can remain hidden from wider audiences.
              </p>
            </div>

            <div className="bg-[#F8F3EA] border border-[#E3D8C6] rounded-lg p-6 sm:p-7">
              <div className="w-10 h-10 rounded-md bg-[#FFFDF9] border border-[#E3D8C6] flex items-center justify-center text-[#7D8B68] mb-4">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#3B2A20] mb-2">
                Customer Connection
              </h3>
              <p className="text-sm text-[#665144] leading-relaxed">
                Customers often find it difficult to discover authentic local
                artisans.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED CRAFTS SECTION */}
      <section className="py-16 sm:py-20 craft-lattice border-b border-[#E3D8C6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2A20] leading-tight">
                Explore Traditional Crafts
              </h2>
              <p className="text-base text-[#665144] mt-2 max-w-2xl">
                Discover the skills, stories and products behind India&apos;s
                diverse craftsmanship.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B85C38] hover:text-[#9A4828] cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>View all crafts</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CRAFT_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className="group bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg overflow-hidden text-left cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <CraftImage
                    src={category.image}
                    alt={`${category.name} — ${category.shortDescription}`}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 flex items-start justify-between gap-4 flex-1">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#3B2A20] group-hover:text-[#B85C38] transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-[#665144] mt-1 leading-relaxed">
                      {category.shortDescription}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-md bg-[#F8F3EA] border border-[#E3D8C6] flex items-center justify-center text-[#3B2A20] group-hover:bg-[#B85C38] group-hover:text-white group-hover:border-[#B85C38] transition-colors shrink-0 mt-0.5"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED ARTISANS SECTION */}
      <section className="py-16 sm:py-20 bg-[#FFFDF9] border-b border-[#E3D8C6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2A20] leading-tight">
                Meet the Makers
              </h2>
              <p className="text-base text-[#665144] mt-2 max-w-2xl">
                Behind every handmade product is a person, a skill and a story.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('artisans')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B85C38] hover:text-[#9A4828] cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>Meet all artisans</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredArtisans.map((artisan) => (
              <ArtisanCard
                key={artisan.id}
                artisan={artisan}
                onViewProfile={onViewArtisan}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURED PRODUCTS SECTION */}
      <section className="py-16 sm:py-20 paper-grain border-b border-[#E3D8C6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2A20] leading-tight">
                From Their Hands to Your Discovery
              </h2>
              <p className="text-base text-[#665144] mt-2 max-w-2xl">
                Explore authentic handmade creations crafted in rural workshops
                across India.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B85C38] hover:text-[#9A4828] cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>Browse all products</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={onViewProduct}
                onViewArtisan={onViewArtisan}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS SECTION */}
      <section className="py-16 sm:py-20 bg-[#FFFDF9] border-b border-[#E3D8C6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-widest uppercase text-[#B85C38] mb-2">
              How It Works
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2A20] leading-tight">
              Visibility, Discovery, Connection
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Subtle connecting line on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-[1px] bg-[#E3D8C6]"
            />

            {howItWorksSteps.map((item) => (
              <div key={item.step} className="relative flex flex-col">
                <div className="w-12 h-12 rounded-full bg-[#F8F3EA] border border-[#B85C38] text-[#B85C38] font-serif font-semibold text-base flex items-center justify-center tabular-nums mb-4 relative z-10">
                  {item.step}
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#3B2A20] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#665144] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHY IT MATTERS SECTION */}
      <section className="py-16 sm:py-20 bg-[#F8F3EA] border-b border-[#E3D8C6]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium tracking-widest uppercase text-[#7D8B68] mb-2">
              Why It Matters
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2A20] leading-tight">
              Giving Rural Craft a Lasting Digital Presence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-7 sm:p-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#B85C38] mb-3">
                SUPPORT
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#3B2A20] mb-2">
                Greater Visibility
              </h3>
              <p className="text-sm sm:text-base text-[#665144] leading-relaxed">
                Helps rural artisans gain greater visibility beyond local weekly
                markets.
              </p>
            </div>

            <div className="bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-7 sm:p-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D4A24C] mb-3">
                PRESERVE
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#3B2A20] mb-2">
                Craft Recognition
              </h3>
              <p className="text-sm sm:text-base text-[#665144] leading-relaxed">
                Helps traditional crafts and skills receive recognition for
                their heritage.
              </p>
            </div>

            <div className="bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-7 sm:p-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#7D8B68] mb-3">
                CONNECT
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#3B2A20] mb-2">
                Direct Bridge
              </h3>
              <p className="text-sm sm:text-base text-[#665144] leading-relaxed">
                Creates a bridge between artisans and potential customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CALL-TO-ACTION SECTION */}
      <section className="bg-[#3B2A20] text-[#F8F3EA] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F3EA] leading-tight">
              Every Craft Has a Story.
            </h2>
            <p className="text-base sm:text-lg text-[#E6DDD0] leading-relaxed">
              Discover the people, skills and traditions behind handmade
              creations.
            </p>
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-medium rounded-md bg-[#B85C38] text-white hover:bg-[#9A4828] cursor-pointer transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explore Crafts</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('artisans')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-medium rounded-md border border-[#F8F3EA]/60 text-[#F8F3EA] hover:bg-[#523B2E] cursor-pointer transition-colors duration-150 whitespace-nowrap"
              >
                <span>Meet the Artisans</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
