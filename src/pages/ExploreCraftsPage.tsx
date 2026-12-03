import { Search, X } from 'lucide-react';
import {
  CRAFT_CATEGORIES,
  PRODUCTS,
  type CraftCategory,
} from '../data/craftData';
import { ProductCard } from '../components/ProductCard';

interface ExploreCraftsPageProps {
  selectedCategory: CraftCategory | 'All';
  searchQuery: string;
  onCategoryChange: (category: CraftCategory | 'All') => void;
  onSearchChange: (query: string) => void;
  onViewProduct: (productId: string) => void;
  onViewArtisan: (artisanId: string) => void;
}

export function ExploreCraftsPage({
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onViewProduct,
  onViewArtisan,
}: ExploreCraftsPageProps) {
  const categories: (CraftCategory | 'All')[] = [
    'All',
    ...CRAFT_CATEGORIES.map((c) => c.name),
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return (
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      product.artisanName.toLowerCase().includes(normalizedQuery) ||
      product.location.toLowerCase().includes(normalizedQuery) ||
      product.shortDescription.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery)
    );
  });

  const handleReset = () => {
    onCategoryChange('All');
    onSearchChange('');
  };

  return (
    <div className="paper-grain min-h-[70vh]">
      {/* Page Header */}
      <section className="bg-[#FFFDF9] border-b border-[#E3D8C6] py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#B85C38] mb-2">
              Craft Directory
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3B2A20] leading-tight">
              Explore Crafts
            </h1>
            <p className="text-base sm:text-lg text-[#665144] mt-3 leading-relaxed">
              Find handmade creations by craft, category and region.
            </p>
          </div>

          {/* Search and Category Filters */}
          <div className="mt-8 space-y-5">
            {/* Search Input */}
            <div className="relative max-w-xl">
              <label htmlFor="explore-search" className="sr-only">
                Search products or crafts
              </label>
              <Search
                className="w-4 h-4 text-[#665144] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="explore-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products or crafts..."
                className="w-full pl-10 pr-10 py-2.5 bg-[#F8F3EA] border border-[#E3D8C6] rounded-md text-sm text-[#3B2A20] placeholder:text-[#665144]/70 focus:bg-[#FFFDF9] focus:border-[#B85C38] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#665144] hover:text-[#3B2A20] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Segmented Filter Buttons */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter crafts by category"
            >
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onCategoryChange(category)}
                    aria-pressed={isActive}
                    className={`px-4 py-2 text-sm font-medium rounded-md border cursor-pointer transition-colors duration-150 whitespace-nowrap ${
                      isActive
                        ? 'bg-[#3B2A20] text-[#F8F3EA] border-[#3B2A20]'
                        : 'bg-[#F8F3EA] text-[#3B2A20] border-[#E3D8C6] hover:bg-[#EFE7D8]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6 text-sm text-[#665144]">
            <p className="tabular-nums">
              Showing <span className="font-semibold text-[#3B2A20]">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'creation' : 'creations'}
              {selectedCategory !== 'All' && (
                <span>
                  {' '}
                  in <span className="font-medium text-[#3B2A20]">{selectedCategory}</span>
                </span>
              )}
            </p>
            {(selectedCategory !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={handleReset}
                className="text-sm font-medium text-[#B85C38] hover:text-[#9A4828] cursor-pointer underline underline-offset-2"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewProduct={onViewProduct}
                  onViewArtisan={onViewArtisan}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg p-12 text-center max-w-lg mx-auto">
              <h2 className="font-serif text-2xl font-semibold text-[#3B2A20] mb-2">
                No crafts found. Try another search.
              </h2>
              <p className="text-sm text-[#665144] mb-6">
                Try searching for a craft like Pottery, Textiles, Meena, or a
                region such as Kutch.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 text-sm font-medium rounded-md bg-[#B85C38] text-white hover:bg-[#9A4828] cursor-pointer transition-colors"
              >
                Show All Crafts
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
