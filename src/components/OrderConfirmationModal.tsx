import React from 'react';
import {
  CheckCircle2,
  X,
  Printer,
  Truck,
  ShieldCheck,
  Calendar,
  Phone,
  Copy,
  Check,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Order } from '../types';

interface OrderConfirmationModalProps {
  order: Order | null;
  onClose: () => void;
  onOpenTracking: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  order,
  onClose,
  onOpenTracking,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!order) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-gray-200 rounded-3xl shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col text-gray-900">
        
        {/* Top Celebration Bar */}
        <div className="bg-gray-50 p-6 text-center border-b border-gray-200 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-gray-500 hover:text-gray-900 rounded-full bg-gray-200/80 hover:bg-gray-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mx-auto mb-3 shadow-sm">
            <CheckCircle2 className="w-8 h-8 animate-bounce" />
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-gray-900 font-sans">
            Order Placed Successfully!
          </h2>
          <p className="text-xs text-gray-600 mt-1 max-w-md mx-auto font-medium">
            Thank you for choosing Elite Tech. Your device is being prepared with 100% official warranty.
          </p>

          {/* Tracking Code Chip */}
          <div className="mt-4 inline-flex items-center gap-2 bg-white border border-blue-200 px-4 py-2 rounded-full text-xs shadow-sm">
            <span className="text-gray-500 font-medium">Tracking Code:</span>
            <span className="font-mono font-bold text-blue-600 text-sm">{order.id}</span>
            <button
              onClick={handleCopyCode}
              className="ml-1 text-gray-400 hover:text-blue-600 transition-colors"
              title="Copy Tracking ID"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Invoice Printable Details */}
        <div className="overflow-y-auto p-6 space-y-6 text-xs text-gray-700">
          
          {/* Order Metadata Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50 p-3.5 rounded-2xl border border-gray-200 text-center">
            <div>
              <div className="text-[10px] text-gray-500 font-semibold uppercase">Date</div>
              <div className="font-bold text-gray-900 mt-0.5">{new Date(order.createdAt).toLocaleDateString()}</div>
            </div>
            <div>
              <div className="text-[10px] text-gray-500 font-semibold uppercase">Payment</div>
              <div className="font-bold text-blue-600 uppercase mt-0.5">{order.paymentMethod}</div>
            </div>
            <div>
              <div className="text-[10px] text-gray-500 font-semibold uppercase">Status</div>
              <div className="font-bold text-emerald-600 mt-0.5">{order.orderStatus}</div>
            </div>
            <div>
              <div className="text-[10px] text-gray-500 font-semibold uppercase">Total Amount</div>
              <div className="font-extrabold text-gray-900 mt-0.5">৳{order.totalAmount.toLocaleString()} BDT</div>
            </div>
          </div>

          {/* Customer & Address Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-1">
              <div className="font-bold text-gray-900 text-xs mb-1">Customer Information</div>
              <div><span className="text-gray-500 font-medium">Name:</span> {order.customer.fullName}</div>
              <div><span className="text-gray-500 font-medium">Phone:</span> {order.customer.phone}</div>
              {order.customer.email && <div><span className="text-gray-500 font-medium">Email:</span> {order.customer.email}</div>}
            </div>

            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-1">
              <div className="font-bold text-gray-900 text-xs mb-1">Delivery Address</div>
              <div>{order.customer.address}</div>
              <div>{order.customer.district}, {order.customer.cityDivision}</div>
            </div>
          </div>

          {/* Itemized Invoice Table */}
          <div className="space-y-2">
            <div className="font-bold text-gray-900 text-xs">Itemized Order Summary</div>
            <div className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden divide-y divide-gray-200">
              {order.items.map((item, idx) => (
                <div key={idx} className="p-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.productName} className="w-10 h-10 object-cover rounded-xl bg-white border border-gray-200" />
                    <div>
                      <div className="font-bold text-gray-900">{item.productName}</div>
                      <div className="text-[11px] text-blue-600 font-medium">{item.variantName} x {item.quantity}</div>
                    </div>
                  </div>
                  <div className="font-extrabold text-blue-600 text-sm">
                    ৳{(item.unitPrice * item.quantity).toLocaleString()} BDT
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Order Timeline */}
          <div className="space-y-3 bg-gray-50 p-4 rounded-2xl border border-gray-200">
            <div className="font-bold text-gray-900 text-xs flex items-center justify-between">
              <span>Order Tracking Timeline</span>
              <span className="text-emerald-600 text-[10px] font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Official Warranty Verified
              </span>
            </div>

            <div className="space-y-3 pt-1">
              {order.trackingHistory.map((step, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold ${
                    step.completed ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className={`font-bold text-xs ${step.completed ? 'text-gray-900' : 'text-gray-400'}`}>
                        {step.title}
                      </span>
                      <span className="text-[10px] text-gray-400 font-medium">{step.timestamp}</span>
                    </div>
                    <div className="text-[11px] text-gray-500 font-normal">{step.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              onClick={() => {
                onClose();
                onOpenTracking();
              }}
              className="w-full sm:flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Truck className="w-4 h-4" />
              <span>Track Order Live</span>
            </button>

            <button
              onClick={handlePrint}
              className="w-full sm:w-auto px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs rounded-full flex items-center justify-center gap-2 border border-gray-200 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Invoice</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
