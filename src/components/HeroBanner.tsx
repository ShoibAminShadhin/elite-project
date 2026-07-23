import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Zap,
  ChevronRight,
  ArrowRight,
  Clock,
  Flame,
  CreditCard
} from 'lucide-react';
import { Product } from '../types';

interface HeroBannerProps {
  onSelectProduct: (product: Product) => void;
  featuredProducts: Product[];
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onSelectProduct, featuredProducts }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Flash Sale Timer Countdown state
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const heroSlides = [
    {
      title: "Apple iPhone 16 Pro Max",
      subtitle: "Official Warranty • Grade 5 Titanium • A18 Pro Bionic",
      tag: "FLAGSHIP LAUNCH",
      price: "৳1,85,000 BDT",
      oldPrice: "৳1,98,000 BDT",
      badge: "Save ৳13,000",
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
      productId: "prod-iphone-16-pro-max",
      colorGradient: "from-amber-950 via-zinc-900 to-zinc-950"
    },
    {
      title: "Samsung Galaxy S25 Ultra 5G",
      subtitle: "200MP Quad Camera • Snapdragon 8 Gen 4 • Built-in S Pen",
      tag: "PRE-ORDER SPECIAL",
      price: "৳1,65,000 BDT",
      oldPrice: "৳1,78,000 BDT",
      badge: "Free Wireless Charger",
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80",
      productId: "prod-samsung-s25-ultra",
      colorGradient: "from-indigo-950 via-zinc-900 to-zinc-950"
    },
    {
      title: "MacBook Pro 16\" M3 Max",
      subtitle: "36GB Unified Memory • 1TB SSD • Liquid Retina XDR",
      tag: "STUDIO POWERHOUSE",
      price: "৳3,85,000 BDT",
      oldPrice: "৳4,10,000 BDT",
      badge: "Save ৳25,000",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
      productId: "prod-macbook-pro-m3-max",
      colorGradient: "from-purple-950 via-zinc-900 to-zinc-950"
    }
  ];

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(slideInterval);
  }, [heroSlides.length]);

  const slide = heroSlides[currentSlide];
  const matchedProduct = featuredProducts.find(p => p.id === slide.productId) || featuredProducts[0];

  return (
    <div className="bg-gray-50 text-gray-900 pt-4 pb-8 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Banner Container */}
        <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-sm min-h-[380px] lg:min-h-[420px] flex items-center">
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 w-full">
            
            {/* Text & Details Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full border border-blue-100">
                <Flame className="w-3.5 h-3.5 text-blue-600 animate-bounce" />
                <span>{slide.tag}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight font-sans">
                {slide.title}
              </h1>

              <p className="text-gray-600 text-sm sm:text-base font-normal max-w-xl">
                {slide.subtitle}
              </p>

              <div className="flex flex-wrap items-baseline gap-3 pt-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-blue-600">
                  {slide.price}
                </span>
                <span className="text-sm sm:text-base text-gray-400 line-through">
                  {slide.oldPrice}
                </span>
                <span className="bg-rose-50 text-rose-600 border border-rose-200 text-xs font-bold px-2.5 py-1 rounded-full">
                  {slide.badge}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => matchedProduct && onSelectProduct(matchedProduct)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-full shadow-sm flex items-center gap-2 text-sm transition-all transform active:scale-95"
                >
                  <span>Buy Now with Warranty</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>100% Original Sealed Box</span>
                </div>
              </div>
            </div>

            {/* Product Image Preview */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative group cursor-pointer" onClick={() => matchedProduct && onSelectProduct(matchedProduct)}>
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="relative z-10 w-full max-w-xs sm:max-w-sm h-64 sm:h-80 object-cover rounded-2xl shadow-md border border-gray-200 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="absolute bottom-4 left-6 sm:left-10 z-20 flex gap-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all ${
                  currentSlide === idx ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Flash Sale Bar & Features Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-6">
          
          {/* Flash Sale Banner Box */}
          <div className="md:col-span-5 bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                <Flame className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                  Flash Deals Active
                </div>
                <div className="text-sm font-semibold text-gray-900">Up to 15% OFF Tech</div>
              </div>
            </div>

            {/* Countdown Clock */}
            <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800 bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-blue-600 font-mono">
                {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Store Benefits Row */}
          <div className="md:col-span-7 bg-white border border-gray-200 rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs shadow-sm">
            <div className="flex items-center gap-2.5">
              <Truck className="w-5 h-5 text-blue-600 shrink-0" />
              <div>
                <div className="font-bold text-gray-900">4-Hour Express</div>
                <div className="text-gray-500 text-[11px]">Dhaka City Fast Delivery</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <div className="font-bold text-gray-900">Authentic Device</div>
                <div className="text-gray-500 text-[11px]">Official Warranty BD</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
              <CreditCard className="w-5 h-5 text-indigo-600 shrink-0" />
              <div>
                <div className="font-bold text-gray-900">0% EMI Available</div>
                <div className="text-gray-500 text-[11px]">Up to 12 Months</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
