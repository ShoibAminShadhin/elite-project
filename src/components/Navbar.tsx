import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  Truck,
  Sparkles,
  Phone,
  ShieldCheck,
  ChevronDown,
  X,
  Menu,
  Clock,
  Compass,
  ArrowRight,
  User as UserIcon
} from 'lucide-react';
import { Product, User } from '../types';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  currentUser: User | null;
  onOpenAuth: () => void;
  onOpenCart: () => void;
  onOpenTracking: () => void;
  onOpenAiAssistant: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  currentUser,
  onOpenAuth,
  onOpenCart,
  onOpenTracking,
  onOpenAiAssistant,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  products,
  onSelectProduct,
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim().length > 1
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const categoriesList = [
    { id: 'all', label: 'All Products' },
    { id: 'smartphones', label: 'Smartphones' },
    { id: 'laptops', label: 'MacBooks & Laptops' },
    { id: 'wearables', label: 'Smartwatches' },
    { id: 'audio', label: 'Audio & Headphones' },
    { id: 'gaming', label: 'Gaming & PC' },
    { id: 'accessories', label: 'Accessories' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white text-gray-900 border-b border-gray-200 shadow-sm">
      {/* Top Bar Announcement */}
      <div className="bg-black text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-400 bg-blue-950/80 px-2.5 py-0.5 rounded-full text-[11px]">
              <Sparkles className="w-3 h-3 text-blue-400" /> Flash Deals Active
            </span>
            <span className="hidden md:inline text-gray-300 text-[11px]">
              ⚡ 4-Hour Express Delivery in Dhaka | 100% Authentic Official Devices
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={onOpenTracking}
              className="hover:text-blue-400 flex items-center gap-1.5 transition-colors text-[11px]"
            >
              <Truck className="w-3.5 h-3.5 text-blue-400" />
              <span>Track Order</span>
            </button>
            <span className="text-gray-700">|</span>
            <div className="flex items-center gap-1 text-gray-300 text-[11px]">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>Hotline: +880 1700-000000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white text-lg tracking-tighter shadow-sm group-hover:scale-105 transition-transform">
              ET
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-gray-900 font-sans leading-none">
                ELITE <span className="text-blue-600">TECH</span>
              </span>
              <span className="text-[10px] tracking-widest text-gray-400 uppercase mt-0.5 font-medium">
                Authentic Gadgets BD
              </span>
            </div>
          </a>
        </div>

        {/* Live Search Bar */}
        <div ref={searchRef} className="hidden md:block flex-1 max-w-xl relative">
          <div className="relative">
            <input
              type="text"
              placeholder="Search iPhone 16, Galaxy S25, MacBook M3, Sony XM5..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              className="w-full bg-gray-100 text-gray-900 placeholder-gray-400 text-xs sm:text-sm rounded-full pl-11 pr-10 py-2.5 border border-gray-200 focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Autocomplete Search Dropdown */}
          {isSearchFocused && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden z-50">
              {searchResults.length > 0 ? (
                <div>
                  <div className="p-2.5 text-xs font-semibold text-gray-500 border-b border-gray-100 bg-gray-50">
                    Matching Devices ({searchResults.length})
                  </div>
                  {searchResults.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        onSelectProduct(item);
                        setIsSearchFocused(false);
                      }}
                      className="p-3 flex items-center justify-between hover:bg-blue-50/60 cursor-pointer border-b border-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.thumbnail}
                          alt={item.name}
                          className="w-10 h-10 object-cover rounded-lg bg-gray-100 border border-gray-200"
                        />
                        <div>
                          <div className="text-sm font-semibold text-gray-900 line-clamp-1">{item.name}</div>
                          <div className="text-xs text-gray-500 flex items-center gap-2">
                            <span>{item.brand}</span>
                            <span>•</span>
                            <span className="text-blue-600 font-medium">{item.warrantyType}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-blue-600">৳{item.price.toLocaleString()}</div>
                        {item.originalPrice && (
                          <div className="text-[11px] text-gray-400 line-through">৳{item.originalPrice.toLocaleString()}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : searchQuery.trim() !== '' ? (
                <div className="p-6 text-center text-gray-500 text-sm">
                  No gadgets found matching "{searchQuery}". Try searching for "Apple", "Samsung", or "Laptop".
                </div>
              ) : (
                <div className="p-3.5 text-xs text-gray-500">
                  <div className="font-semibold text-gray-800 mb-2">Popular Searches</div>
                  <div className="flex flex-wrap gap-2">
                    {['iPhone 16 Pro Max', 'Galaxy S25 Ultra', 'MacBook M3', 'Sony WH-1000XM5', 'Anker PowerBank'].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => {
                          onSearchChange(tag);
                          setIsSearchFocused(true);
                        }}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs transition-colors font-medium"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* User Auth Button */}
          {currentUser ? (
            <button
              onClick={onOpenAuth}
              className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-3.5 py-2 rounded-full border border-blue-200 transition-all flex items-center gap-2 active:scale-95 shadow-sm"
              aria-label="User Profile"
            >
              <div className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center">
                {currentUser.fullName.charAt(0).toUpperCase()}
              </div>
              <span className="hidden md:inline text-xs font-bold truncate max-w-[90px]">
                {currentUser.fullName.split(' ')[0]}
              </span>
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="bg-gray-100 hover:bg-gray-200 text-gray-900 px-3.5 py-2 rounded-full border border-gray-200 transition-all flex items-center gap-2 active:scale-95"
              aria-label="User Login"
            >
              <UserIcon className="w-4 h-4 text-gray-800" />
              <span className="hidden md:inline text-xs font-semibold">Login</span>
            </button>
          )}

          {/* AI Assistant Button */}
          <button
            onClick={onOpenAiAssistant}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-sm transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-blue-200 animate-pulse" />
            <span className="hidden sm:inline">AI Gadget Advisor</span>
            <span className="sm:hidden">AI Advisor</span>
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            className="relative bg-gray-100 hover:bg-gray-200 text-gray-900 px-3.5 py-2 rounded-full border border-gray-200 transition-all flex items-center gap-2 active:scale-95"
            aria-label="View Shopping Cart"
          >
            <ShoppingCart className="w-4 h-4 text-gray-800" />
            <span className="hidden md:inline text-xs font-semibold">Cart</span>
            {cartCount > 0 && (
              <span className="bg-blue-600 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Categories Sub-Nav */}
      <nav className="hidden lg:block bg-gray-50/80 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs font-medium">
          <div className="flex items-center space-x-1">
            {categoriesList.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-4 py-2.5 transition-all border-b-2 font-medium ${
                    active
                      ? 'border-blue-600 text-blue-600 font-bold bg-white'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-100/50'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-gray-500 text-[11px]">
            <span className="flex items-center gap-1 text-emerald-600 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" /> Official Warranty Guaranteed
            </span>
            <span className="text-gray-300">•</span>
            <span>Pre-Order Specials</span>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-4 shadow-lg">
          <div className="relative">
            <input
              type="text"
              placeholder="Search gadgets..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-gray-100 text-gray-900 text-sm rounded-xl pl-10 pr-4 py-2 border border-gray-200"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left p-2.5 rounded-xl text-xs font-medium border ${
                  selectedCategory === cat.id
                    ? 'bg-blue-50 border-blue-600 text-blue-600 font-bold'
                    : 'bg-gray-50 border-gray-200 text-gray-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-gray-200 flex justify-between text-xs text-gray-500">
            <button onClick={onOpenTracking} className="text-blue-600 hover:underline font-semibold">
              Track Your Order
            </button>
            <span>Hotline: +880 1700-000000</span>
          </div>
        </div>
      )}
    </header>
  );
};
