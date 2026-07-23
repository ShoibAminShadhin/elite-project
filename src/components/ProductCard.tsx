import React, { useState } from 'react';
import {
  ShoppingCart,
  Eye,
  Star,
  ShieldCheck,
  Zap,
  Check,
  Flame
} from 'lucide-react';
import { Product, ProductVariant } from '../types';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
}) => {
  const defaultVariant = product.variants[0] || {
    id: 'default',
    name: 'Standard',
    price: product.price,
    inStock: true,
  };

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(defaultVariant);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedVariant);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1800);
  };

  return (
    <div
      onClick={() => onQuickView(product)}
      className="group bg-white border border-gray-200 hover:border-gray-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative"
    >
      {/* Badges Bar */}
      <div className="absolute top-3 left-3 right-3 z-10 flex justify-between items-start gap-1 pointer-events-none">
        <div className="flex flex-col gap-1">
          {product.isFlashDeal && (
            <span className="bg-rose-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
              <Flame className="w-3 h-3 animate-pulse" /> {product.flashDealDiscount}% OFF
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-blue-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
              NEW
            </span>
          )}
        </div>

        <span className="bg-white/90 backdrop-blur-md text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-md border border-emerald-200 shadow-sm flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-emerald-600" />
          {product.warrantyType.includes('Official') ? 'Official' : 'Warranty'}
        </span>
      </div>

      {/* Main Thumbnail Image */}
      <div className="relative pt-[85%] bg-gray-100 overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Quick View Hover Overlay */}
        <div className="absolute inset-0 bg-gray-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="bg-white text-gray-900 hover:bg-blue-600 hover:text-white font-bold px-4 py-2 rounded-full text-xs flex items-center gap-1.5 shadow-md transition-all transform hover:scale-105"
          >
            <Eye className="w-4 h-4" /> Quick View
          </button>
        </div>
      </div>

      {/* Card Info Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
            <span className="font-bold text-blue-600 uppercase tracking-wider">{product.brand}</span>
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="font-bold text-gray-800">{product.rating}</span>
              <span className="text-gray-400">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="font-bold text-sm text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors leading-snug">
            {product.name}
          </h3>

          <p className="text-[11px] text-gray-500 line-clamp-1 mt-1 font-normal">
            {product.shortDescription}
          </p>

          {/* Storage / Color Variants Selector */}
          {product.variants.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariant(v)}
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border transition-all ${
                    selectedVariant.id === v.id
                      ? 'bg-blue-50 text-blue-600 border-blue-600'
                      : 'bg-gray-100 text-gray-600 border-gray-200 hover:text-gray-900'
                  }`}
                >
                  {v.storage || v.color || v.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Pricing & Add to Cart Action */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-base font-extrabold text-blue-600">
              ৳{selectedVariant.price.toLocaleString()} BDT
            </div>
            {selectedVariant.originalPrice && (
              <div className="text-[11px] text-gray-400 line-through">
                ৳{selectedVariant.originalPrice.toLocaleString()}
              </div>
            )}
          </div>

          <button
            onClick={handleQuickAdd}
            className={`p-2.5 rounded-full font-semibold text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm ${
              addedSuccess
                ? 'bg-emerald-600 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white active:scale-95'
            }`}
            title="Add to Cart"
          >
            {addedSuccess ? (
              <>
                <Check className="w-4 h-4" /> Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
