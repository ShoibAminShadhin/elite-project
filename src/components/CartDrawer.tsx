import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  ArrowRight,
  ShieldCheck,
  Tag,
  Check,
  Zap
} from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onProceedToCheckout: (appliedDiscount: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.selectedVariant.price * item.quantity,
    0
  );

  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const total = subtotal - discountAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase().trim() === 'ELITE10') {
      setDiscountPercent(10);
      setCouponApplied(true);
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code. Try ELITE10 for 10% off.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-gray-900/60 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-gray-200 shadow-2xl flex flex-col justify-between">
          
          {/* Cart Drawer Header */}
          <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-50 rounded-xl text-blue-600 border border-blue-100">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-extrabold text-base text-gray-900 font-sans">Shopping Cart</h2>
                <span className="text-xs text-gray-500 font-medium">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)} Items Selected
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-gray-500 hover:text-gray-900 rounded-full hover:bg-gray-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items Scroll Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-gray-900 text-base">Your Cart is Empty</h3>
                  <p className="text-xs text-gray-500 max-w-xs font-normal">
                    Browse our authentic smartphones, laptops, and audio gear to add items to your cart.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-full text-xs shadow-sm transition-all"
                >
                  Explore Tech Products
                </button>
              </div>
            ) : (
              cartItems.map((item) => {
                const itemTotal = item.selectedVariant.price * item.quantity;
                return (
                  <div
                    key={`${item.product.id}-${item.selectedVariant.id}`}
                    className="bg-white p-3.5 rounded-2xl border border-gray-200 flex gap-3 relative group shadow-sm"
                  >
                    <img
                      src={item.product.thumbnail}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-xl bg-gray-100 border border-gray-200 shrink-0"
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-bold text-xs text-gray-900 line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.product.id, item.selectedVariant.id)}
                            className="text-gray-400 hover:text-rose-600 p-0.5 transition-colors"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-[11px] text-blue-600 font-medium mt-0.5">
                          {item.selectedVariant.name}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
                        <div className="flex items-center border border-gray-200 rounded-full bg-gray-50">
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.selectedVariant.id, -1)
                            }
                            className="p-1 text-gray-500 hover:text-gray-900"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-gray-900 font-mono">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.selectedVariant.id, 1)
                            }
                            className="p-1 text-gray-500 hover:text-gray-900"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="font-extrabold text-sm text-blue-600">
                            ৳{itemTotal.toLocaleString()} BDT
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-3">
              {/* Promo Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Coupon (e.g. ELITE10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full bg-white text-gray-900 placeholder-gray-400 text-xs rounded-xl pl-8 pr-3 py-2 border border-gray-200 uppercase focus:outline-none focus:border-blue-600 font-medium"
                  />
                  <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>
                <button
                  type="submit"
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold px-3 py-2 rounded-xl text-xs border border-gray-300 transition-colors"
                >
                  Apply
                </button>
              </form>

              {couponApplied && (
                <div className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg flex items-center gap-1.5 font-medium">
                  <Check className="w-3.5 h-3.5" /> 10% Coupon Applied! You saved ৳{discountAmount.toLocaleString()} BDT
                </div>
              )}

              {couponError && (
                <div className="text-[11px] text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-lg font-medium">
                  {couponError}
                </div>
              )}

              {/* Subtotal Calculation */}
              <div className="space-y-1.5 text-xs text-gray-600 pt-1 font-medium">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-gray-900">৳{subtotal.toLocaleString()} BDT</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount (10%):</span>
                    <span>-৳{discountAmount.toLocaleString()} BDT</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-400 text-[11px]">
                  <span>Delivery Fee:</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-gray-900 pt-2 border-t border-gray-200">
                  <span>Estimated Total:</span>
                  <span className="text-blue-600 text-base">৳{total.toLocaleString()} BDT</span>
                </div>
              </div>

              {/* Checkout Trigger Button */}
              <button
                onClick={() => {
                  onProceedToCheckout(discountAmount);
                  onClose();
                }}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-full shadow-sm flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 text-center font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Secure Checkout with bKash / Nagad / Cash on Delivery</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
