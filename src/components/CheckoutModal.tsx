import React, { useState } from 'react';
import {
  X,
  Truck,
  ShieldCheck,
  CreditCard,
  Phone,
  Check,
  MapPin,
  Sparkles,
  ArrowRight,
  Lock,
  Wallet
} from 'lucide-react';
import { CartItem, OrderCustomer, Order, User } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  appliedDiscount: number;
  onOrderPlaced: (order: Order) => void;
  currentUser?: User | null;
  onOpenAuth?: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  appliedDiscount,
  onOrderPlaced,
  currentUser,
  onOpenAuth,
}) => {
  if (!isOpen) return null;

  const [customer, setCustomer] = useState<OrderCustomer>(() => ({
    fullName: currentUser?.fullName || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    address: currentUser?.address || '',
    cityDivision: currentUser?.cityDivision || 'Dhaka Division',
    district: currentUser?.district || 'Dhaka',
    notes: '',
  }));

  React.useEffect(() => {
    if (currentUser) {
      setCustomer(prev => ({
        ...prev,
        fullName: currentUser.fullName || prev.fullName,
        phone: currentUser.phone || prev.phone,
        email: currentUser.email || prev.email,
        address: currentUser.address || prev.address,
        cityDivision: currentUser.cityDivision || prev.cityDivision,
        district: currentUser.district || prev.district,
      }));
    }
  }, [currentUser]);

  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad' | 'cod' | 'card'>('bkash');
  const [deliveryType, setDeliveryType] = useState<'express' | 'standard' | 'outside'>('express');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.selectedVariant.price * item.quantity,
    0
  );

  const shippingFee = deliveryType === 'express' ? 120 : deliveryType === 'standard' ? 60 : 150;
  const grandTotal = subtotal - appliedDiscount + shippingFee;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!customer.fullName || !customer.phone || !customer.address) {
      setErrorMessage('Please fill in your Full Name, Phone Number, and Delivery Address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderItems = cartItems.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        brand: item.product.brand,
        variantName: item.selectedVariant.name,
        unitPrice: item.selectedVariant.price,
        quantity: item.quantity,
        image: item.product.thumbnail,
      }));

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer,
          items: orderItems,
          subtotal,
          discountAmount: appliedDiscount,
          shippingFee,
          paymentMethod,
        }),
      });

      const data = await res.json();

      if (data.success && data.order) {
        setIsSubmitting(false);
        onOrderPlaced(data.order);
        onClose();
      } else {
        throw new Error(data.message || 'Failed to record order');
      }
    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMessage(err.message || 'Error processing order. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white border border-gray-200 rounded-3xl shadow-2xl overflow-hidden my-6 max-h-[92vh] flex flex-col text-gray-900">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-50 rounded-xl text-blue-600 border border-blue-100">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-gray-900 font-sans">
                Elite Tech Checkout
              </h2>
              <span className="text-xs text-emerald-600 font-medium">
                100% Secure SSL & Official Warranty Order
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-500 hover:text-gray-900 rounded-full bg-gray-200/80 hover:bg-gray-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmitOrder} className="overflow-y-auto p-6 space-y-6">
          
          {errorMessage && (
            <div className="bg-rose-50 border border-rose-200 text-rose-600 p-3 rounded-2xl text-xs font-semibold">
              {errorMessage}
            </div>
          )}

          {/* Section 1: Customer & Delivery Address */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-blue-600 uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4" /> 1. Shipping & Contact Information
              </h3>

              {currentUser ? (
                <div className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full flex items-center gap-1.5 font-bold w-fit">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Logged in as {currentUser.fullName.split(' ')[0]} (Auto-Filled)</span>
                </div>
              ) : (
                onOpenAuth && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAuth();
                    }}
                    className="text-xs text-blue-600 hover:text-blue-800 font-bold underline flex items-center gap-1"
                  >
                    <span>Already have an account? Sign In for 1-Click Buy</span>
                  </button>
                )
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tanvir Hossain"
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  className="w-full bg-gray-50 text-gray-900 placeholder-gray-400 text-xs rounded-xl p-3 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Mobile Number (BD) *</label>
                <input
                  type="tel"
                  required
                  placeholder="+880 1700-000000"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  className="w-full bg-gray-50 text-gray-900 placeholder-gray-400 text-xs rounded-xl p-3 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700 block mb-1">Delivery Address *</label>
                <input
                  type="text"
                  required
                  placeholder="House No, Road No, Area, Thana"
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  className="w-full bg-gray-50 text-gray-900 placeholder-gray-400 text-xs rounded-xl p-3 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Division</label>
                <select
                  value={customer.cityDivision}
                  onChange={(e) => setCustomer({ ...customer, cityDivision: e.target.value })}
                  className="w-full bg-gray-50 text-gray-900 text-xs rounded-xl p-3 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                >
                  <option value="Dhaka Division">Dhaka Division</option>
                  <option value="Chittagong Division">Chittagong Division</option>
                  <option value="Sylhet Division">Sylhet Division</option>
                  <option value="Rajshahi Division">Rajshahi Division</option>
                  <option value="Khulna Division">Khulna Division</option>
                  <option value="Barisal Division">Barisal Division</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">District / City</label>
                <input
                  type="text"
                  placeholder="e.g. Dhaka, Chittagong, Sylhet"
                  value={customer.district}
                  onChange={(e) => setCustomer({ ...customer, district: e.target.value })}
                  className="w-full bg-gray-50 text-gray-900 text-xs rounded-xl p-3 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Delivery Speed Option */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold text-blue-600 uppercase tracking-wider flex items-center gap-2">
              <Truck className="w-4 h-4" /> 2. Delivery Method
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label
                onClick={() => setDeliveryType('express')}
                className={`p-3.5 rounded-2xl border cursor-pointer text-xs transition-all flex flex-col justify-between ${
                  deliveryType === 'express'
                    ? 'bg-blue-50 border-blue-600 text-blue-600 font-bold shadow-sm'
                    : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900'
                }`}
              >
                <div>
                  <div className="font-bold text-gray-900">Dhaka 4-Hour Express</div>
                  <div className="text-[10px] text-gray-500 mt-0.5 font-medium">Same day fast courier</div>
                </div>
                <div className="text-blue-600 font-mono font-bold mt-2">৳120 BDT</div>
              </label>

              <label
                onClick={() => setDeliveryType('standard')}
                className={`p-3.5 rounded-2xl border cursor-pointer text-xs transition-all flex flex-col justify-between ${
                  deliveryType === 'standard'
                    ? 'bg-blue-50 border-blue-600 text-blue-600 font-bold shadow-sm'
                    : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900'
                }`}
              >
                <div>
                  <div className="font-bold text-gray-900">Dhaka Standard</div>
                  <div className="text-[10px] text-gray-500 mt-0.5 font-medium">24 Hours delivery</div>
                </div>
                <div className="text-blue-600 font-mono font-bold mt-2">৳60 BDT</div>
              </label>

              <label
                onClick={() => setDeliveryType('outside')}
                className={`p-3.5 rounded-2xl border cursor-pointer text-xs transition-all flex flex-col justify-between ${
                  deliveryType === 'outside'
                    ? 'bg-blue-50 border-blue-600 text-blue-600 font-bold shadow-sm'
                    : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900'
                }`}
              >
                <div>
                  <div className="font-bold text-gray-900">Outside Dhaka</div>
                  <div className="text-[10px] text-gray-500 mt-0.5 font-medium">All BD Districts (48h)</div>
                </div>
                <div className="text-blue-600 font-mono font-bold mt-2">৳150 BDT</div>
              </label>
            </div>
          </div>

          {/* Section 3: Payment Options */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold text-blue-600 uppercase tracking-wider flex items-center gap-2">
              <Wallet className="w-4 h-4" /> 3. Payment Method
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'bkash', label: 'bKash Instant', icon: '📱', badge: 'Popular' },
                { id: 'nagad', label: 'Nagad Mobile', icon: '📲', badge: 'Fast' },
                { id: 'cod', label: 'Cash on Delivery', icon: '💵', badge: 'Safe' },
                { id: 'card', label: 'Card / EMI', icon: '💳', badge: '0% EMI' },
              ].map((pm) => (
                <button
                  type="button"
                  key={pm.id}
                  onClick={() => setPaymentMethod(pm.id as any)}
                  className={`p-3 rounded-2xl border text-center text-xs transition-all flex flex-col items-center justify-between gap-1 ${
                    paymentMethod === pm.id
                      ? 'bg-blue-50 border-blue-600 text-blue-600 font-bold shadow-sm'
                      : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span className="text-lg">{pm.icon}</span>
                  <span className="font-semibold text-gray-900">{pm.label}</span>
                  <span className="text-[9px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200 font-bold">
                    {pm.badge}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Order Total Breakdown & Action */}
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2">
            <div className="flex justify-between text-xs text-gray-600 font-medium">
              <span>Items Subtotal ({cartItems.length}):</span>
              <span>৳{subtotal.toLocaleString()} BDT</span>
            </div>
            {appliedDiscount > 0 && (
              <div className="flex justify-between text-xs text-emerald-600 font-medium">
                <span>Discount Applied:</span>
                <span>-৳{appliedDiscount.toLocaleString()} BDT</span>
              </div>
            )}
            <div className="flex justify-between text-xs text-gray-600 font-medium">
              <span>Shipping Fee ({deliveryType}):</span>
              <span>৳{shippingFee} BDT</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-gray-900 pt-2 border-t border-gray-200">
              <span>Grand Total Payable:</span>
              <span className="text-blue-600 text-lg">৳{grandTotal.toLocaleString()} BDT</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-3 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-full shadow-sm flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Generating Order Invoice...</span>
              ) : (
                <>
                  <Check className="w-5 h-5" />
                  <span>Confirm & Place Order (৳{grandTotal.toLocaleString()})</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
