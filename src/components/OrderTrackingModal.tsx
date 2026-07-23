import React, { useState } from 'react';
import {
  X,
  Search,
  Truck,
  ShieldCheck,
  Calendar,
  CheckCircle2,
  Clock,
  Phone,
  PackageCheck
} from 'lucide-react';
import { Order } from '../types';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearchOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    setLoading(true);
    setNotFound(false);
    setSearchedOrder(null);

    try {
      const isPhone = /^\+?[0-9\s-]{8,}$/.test(inputQuery.trim());
      const param = isPhone ? `phone=${encodeURIComponent(inputQuery.trim())}` : `trackingCode=${encodeURIComponent(inputQuery.trim())}`;

      const res = await fetch(`/api/orders/lookup?${param}`);
      const data = await res.json();

      setLoading(false);
      if (data.success && data.orders && data.orders.length > 0) {
        setSearchedOrder(data.orders[0]);
      } else {
        setNotFound(true);
      }
    } catch (err) {
      setLoading(false);
      setNotFound(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white border border-gray-200 rounded-3xl shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col text-gray-900">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-50 rounded-xl text-blue-600 border border-blue-100">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-gray-900 font-sans">Track Your Order</h2>
              <span className="text-xs text-gray-500 font-medium">Real-time status from Elite Tech</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-500 hover:text-gray-900 rounded-full bg-gray-200/80 hover:bg-gray-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Lookup Input Form */}
          <form onSubmit={handleSearchOrder} className="space-y-3">
            <label className="text-xs font-semibold text-gray-700 block">
              Enter Order Tracking Code (e.g. ET-883921) or Mobile Number:
            </label>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  required
                  placeholder="e.g. ET-883921 or +8801711223344"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  className="w-full bg-gray-50 text-gray-900 placeholder-gray-400 text-xs rounded-xl pl-9 pr-4 py-3 border border-gray-200 focus:outline-none focus:border-blue-600 font-medium"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-3 rounded-full text-xs transition-all shadow-sm shrink-0"
              >
                {loading ? 'Searching...' : 'Track'}
              </button>
            </div>
          </form>

          {/* Search Results Display */}
          {searchedOrder && (
            <div className="space-y-4 bg-gray-50 p-5 rounded-2xl border border-gray-200">
              <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                <div>
                  <div className="text-[10px] text-gray-500 uppercase font-semibold">Tracking Code</div>
                  <div className="font-mono font-bold text-blue-600 text-base">{searchedOrder.id}</div>
                </div>
                <div className="text-right">
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full">
                    {searchedOrder.orderStatus}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-gray-700">
                <div>
                  <span className="text-gray-500 block text-[10px]">Customer:</span>
                  <span className="font-bold text-gray-900">{searchedOrder.customer.fullName}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Payment:</span>
                  <span className="font-bold text-blue-600 uppercase">{searchedOrder.paymentMethod}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-500 block text-[10px]">Delivery Address:</span>
                  <span className="text-gray-700">{searchedOrder.customer.address}, {searchedOrder.customer.district}</span>
                </div>
              </div>

              {/* Progress Timeline */}
              <div className="pt-2 space-y-3">
                <div className="text-xs font-bold text-gray-900">Courier Progress:</div>
                <div className="space-y-3">
                  {searchedOrder.trackingHistory.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
                        step.completed ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-500'
                      }`}>
                        {step.completed ? '✓' : idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <span className={`font-bold ${step.completed ? 'text-gray-900' : 'text-gray-400'}`}>
                            {step.title}
                          </span>
                          <span className="text-[10px] text-gray-400 font-medium">{step.timestamp}</span>
                        </div>
                        <p className="text-[11px] text-gray-500">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {notFound && (
            <div className="p-6 bg-gray-50 rounded-2xl border border-rose-200 text-center space-y-2">
              <div className="text-rose-600 font-bold text-sm">No Order Found</div>
              <p className="text-xs text-gray-600 max-w-sm mx-auto font-medium">
                We couldn't find an order matching "{inputQuery}". Please check your tracking code or call Hotline at +880 1700-000000.
              </p>
            </div>
          )}

          {!searchedOrder && !notFound && (
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-xs text-gray-600 space-y-1">
              <div className="font-bold text-gray-900">Tip for Dhaka Express Customers:</div>
              <p className="font-medium">Orders placed before 4 PM in Dhaka receive same-day delivery via Pathao or Steadfast express riders.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
