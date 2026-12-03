import { ArrowRight, MapPin } from 'lucide-react';
import type { CraftProduct } from '../data/craftData';
import { CraftImage } from './CraftImage';

interface ProductCardProps {
  product: CraftProduct;
  onViewProduct: (productId: string) => void;
  onViewArtisan?: (artisanId: string) => void;
}

export function ProductCard({
  product,
  onViewProduct,
  onViewArtisan,
}: ProductCardProps) {
  return (
    <article className="group bg-[#FFFDF9] border border-[#E3D8C6] rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      {/* Product Photograph */}
      <button
        type="button"
        onClick={() => onViewProduct(product.id)}
        className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer text-left block focus-visible:outline-none"
        aria-label={`View details for ${product.name}`}
      >
        <CraftImage
          src={product.image}
          alt={`${product.name} handcrafted by ${product.artisanName} in ${product.location}`}
          wrapperClassName="w-full h-full"
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.34] ${product.imageFocusClass}`}
          fallbackLabel={product.name}
        />
      </button>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        {/* Zero-pill quiet unboxed metadata */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#7D8B68] mb-1.5">
          <span>{product.category}</span>
          <span aria-hidden="true" className="text-[#3B2A20]/30">
            ·
          </span>
          <span className="inline-flex items-center gap-1 text-[#665144]">
            <MapPin className="w-3 h-3 shrink-0 text-[#B85C38]" aria-hidden="true" />
            {product.location}
          </span>
        </div>

        <h3 className="font-serif text-xl font-semibold text-[#3B2A20] leading-snug mb-1">
          {product.name}
        </h3>

        <p className="text-xs text-[#665144] mb-3">
          By{' '}
          {onViewArtisan ? (
            <button
              type="button"
              onClick={() => onViewArtisan(product.artisanId)}
              className="font-medium text-[#3B2A20] hover:text-[#B85C38] underline decoration-[#E3D8C6] underline-offset-2 cursor-pointer transition-colors"
            >
              {product.artisanName}
            </button>
          ) : (
            <span className="font-medium text-[#3B2A20]">{product.artisanName}</span>
          )}
        </p>

        <p className="text-sm text-[#665144] leading-relaxed mb-5 flex-1">
          {product.shortDescription}
        </p>

        <button
          type="button"
          onClick={() => onViewProduct(product.id)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md bg-[#B85C38] text-white hover:bg-[#9A4828] cursor-pointer transition-colors duration-150 whitespace-nowrap"
        >
          <span>View Product</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
