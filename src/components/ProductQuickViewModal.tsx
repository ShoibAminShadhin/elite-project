import React, { useState } from 'react';
import {
  X,
  Star,
  ShieldCheck,
  Truck,
  ShoppingCart,
  Zap,
  Check,
  CreditCard,
  Sparkles,
  Info,
  Clock,
  ThumbsUp
} from 'lucide-react';
import { Product, ProductVariant } from '../types';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, buyNow?: boolean) => void;
  onOpenAiAssistant: () => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onOpenAiAssistant,
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(product.images[0] || product.thumbnail);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0] || { id: 'default', name: 'Standard', price: product.price, inStock: true }
  );
  const [activeTab, setActiveTab] = useState<'specs' | 'emi' | 'reviews'>('specs');
  const [added, setAdded] = useState(false);

  const handleAddToCart = (buyNow = false) => {
    onAddToCart(product, selectedVariant, buyNow);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  // EMI calculation breakdown for Bangladesh banks (3, 6, 12 months)
  const emi3Month = Math.round(selectedVariant.price / 3);
  const emi6Month = Math.round(selectedVariant.price / 6);
  const emi12Month = Math.round(selectedVariant.price / 12);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white border border-gray-200 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col text-gray-900">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-600">
            <Sparkles className="w-4 h-4" />
            <span>ELITE TECH GALLERY</span>
            <span className="text-gray-300">•</span>
            <span className="text-emerald-600 font-medium">{product.warrantyType}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-500 hover:text-gray-900 rounded-full bg-gray-200/80 hover:bg-gray-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left Column: Image Gallery */}
          <div className="md:col-span-6 space-y-4">
            <div className="relative aspect-square bg-gray-100 rounded-2xl border border-gray-200 overflow-hidden flex items-center justify-center p-4">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-contain transition-all duration-300"
              />
              <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-emerald-700 text-[11px] font-bold px-2.5 py-1 rounded-md border border-emerald-200 shadow-sm flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Authentic BD
              </span>
            </div>

            {/* Gallery Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-16 rounded-xl border bg-gray-100 p-1 overflow-hidden shrink-0 transition-all ${
                      selectedImage === img
                        ? 'border-blue-600 ring-2 ring-blue-100'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover rounded-lg" />
                  </button>
                ))}
              </div>
            )}

            {/* Ask AI Helper Note */}
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-xs text-blue-900 font-medium">
                <Sparkles className="w-4 h-4 text-blue-600 animate-pulse shrink-0" />
                <span>Need expert advice comparing this model?</span>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenAiAssistant();
                }}
                className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-bold px-3.5 py-1.5 rounded-full transition-colors shrink-0 shadow-sm"
              >
                Ask AI Advisor
              </button>
            </div>
          </div>

          {/* Right Column: Details & Variant Selection */}
          <div className="md:col-span-6 space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-1 font-medium">
                <span className="font-bold text-blue-600 uppercase">{product.brand}</span>
                <span>•</span>
                <span>{product.categoryLabel}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-gray-900 leading-tight font-sans">
                {product.name}
              </h2>

              <div className="flex items-center gap-3 mt-2 text-xs text-gray-600 font-medium">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-gray-800">{product.rating}</span>
                  <span className="text-gray-400">({product.reviewCount} customer reviews)</span>
                </div>
                <span className="text-gray-300">|</span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> In Stock ({product.stockCount} units)
                </span>
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 flex items-baseline justify-between">
              <div>
                <span className="text-2xl sm:text-3xl font-black text-blue-600">
                  ৳{selectedVariant.price.toLocaleString()} BDT
                </span>
                {selectedVariant.originalPrice && (
                  <span className="text-xs sm:text-sm text-gray-400 line-through ml-2">
                    ৳{selectedVariant.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-500 bg-white px-2.5 py-1 rounded-full border border-gray-200 font-medium">
                VAT Included
              </span>
            </div>

            {/* Variant Choice (Storage / Color) */}
            {product.variants.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                  Select Variant / Color:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {product.variants.map((v) => {
                    const isSelected = selectedVariant.id === v.id;
                    return (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v)}
                        className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-blue-50 border-blue-600 text-blue-600 font-bold shadow-sm'
                            : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {v.colorHex && (
                            <span
                              className="w-3 h-3 rounded-full border border-gray-300"
                              style={{ backgroundColor: v.colorHex }}
                            />
                          )}
                          <span className="truncate">{v.name}</span>
                        </div>
                        <span className="text-[11px] font-mono font-bold text-blue-600">৳{v.price.toLocaleString()}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Delivery & Warranty Guarantees */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200 flex items-center gap-2 text-gray-700">
                <Truck className="w-4 h-4 text-blue-600 shrink-0" />
                <div>
                  <div className="font-bold text-gray-900">Dhaka Delivery</div>
                  <div className="text-[10px] text-gray-500">Express in 4 hours</div>
                </div>
              </div>
              <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200 flex items-center gap-2 text-gray-700">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <div className="font-bold text-gray-900">{product.warrantyType}</div>
                  <div className="text-[10px] text-gray-500">Authentic Replacement</div>
                </div>
              </div>
            </div>

            {/* Action Buttons: Add to Cart & Buy Now */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => handleAddToCart(false)}
                className={`flex-1 py-3.5 px-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white active:scale-95'
                }`}
              >
                {added ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
                <span>{added ? 'Added to Cart' : 'Add to Cart'}</span>
              </button>

              <button
                onClick={() => handleAddToCart(true)}
                className="flex-1 py-3.5 px-4 rounded-full font-bold text-sm bg-black hover:bg-gray-800 text-white flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all"
              >
                <Zap className="w-5 h-5 text-blue-400" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>

          {/* Full Bottom Section: Tabs for Specs, EMI & Reviews */}
          <div className="md:col-span-12 border-t border-gray-200 pt-6">
            <div className="flex border-b border-gray-200 gap-4 text-sm font-bold mb-4">
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2 border-b-2 transition-colors ${
                  activeTab === 'specs'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                Technical Specifications
              </button>
              <button
                onClick={() => setActiveTab('emi')}
                className={`pb-2 border-b-2 transition-colors ${
                  activeTab === 'emi'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                0% EMI Breakdown
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-2 border-b-2 transition-colors ${
                  activeTab === 'reviews'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                Verified Buyer Reviews ({product.reviews.length})
              </button>
            </div>

            {/* Specs Tab */}
            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.specs.map((spec, idx) => (
                  <div key={idx} className="bg-gray-50 p-3 rounded-xl border border-gray-200 flex justify-between text-xs">
                    <span className="font-semibold text-gray-500">{spec.label}</span>
                    <span className="font-bold text-gray-900 text-right ml-4">{spec.value}</span>
                  </div>
                ))}
              </div>
            )}

            {/* EMI Tab */}
            {activeTab === 'emi' && (
              <div className="space-y-4 text-xs">
                <p className="text-gray-600">
                  Pay with leading Bangladeshi bank credit cards (City Bank AMEX, EBL, BRAC Bank, SCB, Dutch-Bangla Bank) at 0% interest:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 text-center">
                    <div className="text-gray-500 font-semibold mb-1">3 Months EMI</div>
                    <div className="text-base font-extrabold text-blue-600">৳{emi3Month.toLocaleString()}/mo</div>
                  </div>
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 text-center">
                    <div className="text-gray-500 font-semibold mb-1">6 Months EMI</div>
                    <div className="text-base font-extrabold text-blue-600">৳{emi6Month.toLocaleString()}/mo</div>
                  </div>
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 text-center">
                    <div className="text-gray-500 font-semibold mb-1">12 Months EMI</div>
                    <div className="text-base font-extrabold text-blue-600">৳{emi12Month.toLocaleString()}/mo</div>
                  </div>
                </div>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="space-y-3">
                {product.reviews.length > 0 ? (
                  product.reviews.map((rev) => (
                    <div key={rev.id} className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900">{rev.userName}</span>
                        <span className="text-gray-400">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="text-gray-700">{rev.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-400 italic">No reviews written yet. Be the first to review!</p>
                )}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
