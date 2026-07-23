import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Truck,
  CreditCard,
  Sparkles,
  Clock,
  Heart
} from 'lucide-react';

interface FooterProps {
  onOpenTracking: () => void;
  onOpenAiAssistant: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTracking, onOpenAiAssistant }) => {
  return (
    <footer className="bg-white text-gray-600 border-t border-gray-200 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        
        {/* Top Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6 rounded-2xl bg-gray-50 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-gray-900 text-xs">100% Authentic Devices</div>
              <div className="text-[11px] text-gray-500">Official Brand Warranty BD</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-gray-900 text-xs">Dhaka 4-Hour Express</div>
              <div className="text-[11px] text-gray-500">Fast Courier across Bangladesh</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-gray-900 text-xs">0% EMI Facilities</div>
              <div className="text-[11px] text-gray-500">Up to 12 Months with BD Banks</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-gray-900 text-xs">24/7 Hotline Support</div>
              <div className="text-[11px] text-gray-500">+880 1700-000000</div>
            </div>
          </div>
        </div>

        {/* Multi-column Navigation Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-xs">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white text-sm shadow-sm">
                ET
              </div>
              <span className="font-black text-lg text-gray-900 font-sans tracking-tight">
                ELITE <span className="text-blue-600">TECH</span>
              </span>
            </div>

            <p className="text-gray-500 leading-relaxed max-w-sm">
              Elite Tech Bangladesh is the premier destination for authentic flagship smartphones, MacBooks, gaming laptops, smartwatches, and audiophile gear with guaranteed official warranty.
            </p>

            <div className="pt-1 flex items-center gap-3 text-gray-700">
              <button
                onClick={onOpenAiAssistant}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-full font-bold flex items-center gap-1.5 shadow-sm transition-colors text-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-200 animate-pulse" />
                <span>Ask AI Advisor</span>
              </button>
            </div>
          </div>

          {/* Store Outlets */}
          <div className="md:col-span-3 space-y-2">
            <div className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-2 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-blue-600" /> Store Outlets
            </div>
            <ul className="space-y-2 text-gray-500 font-medium">
              <li className="hover:text-gray-900">📍 Banani Outlet: Road 11, Block D, Dhaka</li>
              <li className="hover:text-gray-900">📍 Jamuna Future Park: Level 4, Block C, Dhaka</li>
              <li className="hover:text-gray-900">📍 Bashundhara City: Level 6, Block D, Dhaka</li>
              <li className="hover:text-gray-900">📍 Chittagong Outlet: Agrabad Commercial Area</li>
            </ul>
          </div>

          {/* Customer Service Links */}
          <div className="md:col-span-2 space-y-2">
            <div className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-2">
              Customer Care
            </div>
            <ul className="space-y-1.5 text-gray-500 font-medium">
              <li>
                <button onClick={onOpenTracking} className="hover:text-blue-600 text-left font-semibold">
                  Track Your Order
                </button>
              </li>
              <li className="hover:text-gray-900 cursor-pointer">Official Warranty Policy</li>
              <li className="hover:text-gray-900 cursor-pointer">7-Day Replacement Policy</li>
              <li className="hover:text-gray-900 cursor-pointer">0% EMI Bank Partners</li>
              <li className="hover:text-gray-900 cursor-pointer">Terms & Conditions</li>
            </ul>
          </div>

          {/* Payment Gateways */}
          <div className="md:col-span-3 space-y-2">
            <div className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-2">
              Accepted Payment Gateways
            </div>
            <p className="text-[11px] text-gray-500 mb-3">
              We accept instant mobile payments and cards across Bangladesh:
            </p>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="bg-gray-100 border border-gray-200 text-pink-600 font-bold px-2.5 py-1 rounded-full">
                bKash
              </span>
              <span className="bg-gray-100 border border-gray-200 text-orange-600 font-bold px-2.5 py-1 rounded-full">
                Nagad
              </span>
              <span className="bg-gray-100 border border-gray-200 text-blue-600 font-bold px-2.5 py-1 rounded-full">
                Cash on Delivery
              </span>
              <span className="bg-gray-100 border border-gray-200 text-gray-800 font-bold px-2.5 py-1 rounded-full">
                VISA / Mastercard / AMEX
              </span>
            </div>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 gap-2">
          <div>
            © {new Date().getFullYear()} Elite Tech. All rights reserved.
          </div>
          <div className="flex items-center gap-1 font-medium text-gray-500">
            <span>Crafted for Gadget Enthusiasts in Bangladesh</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
