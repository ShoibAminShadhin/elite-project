import React from 'react';
import {
  Smartphone,
  Laptop,
  Watch,
  Headphones,
  Gamepad2,
  Zap,
  Sparkles,
  Filter,
  Check
} from 'lucide-react';
import { FilterState } from '../types';

interface CategorySectionProps {
  filterState: FilterState;
  onFilterChange: (updated: Partial<FilterState>) => void;
  brands: string[];
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  filterState,
  onFilterChange,
  brands,
}) => {
  const categories = [
    { id: 'all', label: 'All Products', icon: Sparkles, badge: 'Popular' },
    { id: 'smartphones', label: 'Smartphones', icon: Smartphone, badge: 'Apple / Samsung' },
    { id: 'laptops', label: 'MacBooks & Laptops', icon: Laptop, badge: 'M3 / ROG' },
    { id: 'wearables', label: 'Smartwatches', icon: Watch, badge: 'Series 10' },
    { id: 'audio', label: 'Audio & Sound', icon: Headphones, badge: 'ANC Headphones' },
    { id: 'gaming', label: 'Gaming & PC', icon: Gamepad2, badge: 'Handhelds' },
    { id: 'accessories', label: 'Power & Cables', icon: Zap, badge: 'Anker / GaN' },
  ];

  return (
    <section className="bg-gray-50 py-6 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 space-y-6">
        
        {/* Category Cards Grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-5 bg-blue-600 rounded-full" />
              Shop by Category
            </h2>
            <span className="text-xs text-gray-500 font-medium">Authentic Tech Inventory</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = filterState.category === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => onFilterChange({ category: cat.id })}
                  className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden group shadow-sm ${
                    isSelected
                      ? 'bg-blue-50 border-blue-600 text-blue-600 shadow-sm'
                      : 'bg-white border-gray-200 hover:border-blue-300 hover:bg-gray-50/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 group-hover:text-blue-600'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
                    )}
                  </div>

                  <div className={`text-xs font-bold line-clamp-1 ${isSelected ? 'text-blue-600' : 'text-gray-900'}`}>{cat.label}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5 font-medium">{cat.badge}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Brands & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 border-t border-gray-200">
          
          {/* Brand Chips */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 no-scrollbar">
            <span className="text-xs font-semibold text-gray-500 shrink-0 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-blue-600" /> Brand:
            </span>
            {brands.map((b) => {
              const active = filterState.brand === b;
              return (
                <button
                  key={b}
                  onClick={() => onFilterChange({ brand: b })}
                  className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 transition-all ${
                    active
                      ? 'bg-blue-600 text-white font-bold shadow-sm'
                      : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-200'
                  }`}
                >
                  {b}
                </button>
              );
            })}
          </div>

          {/* Sort Selector & Quick Toggles */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <button
              onClick={() => onFilterChange({ onlyFlashDeals: !filterState.onlyFlashDeals })}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                filterState.onlyFlashDeals
                  ? 'bg-rose-50 text-rose-600 border-rose-200'
                  : 'bg-white text-gray-600 border-gray-200 hover:text-gray-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-rose-500" />
              <span>Flash Deals</span>
            </button>

            <select
              value={filterState.sortBy}
              onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
              className="bg-white text-gray-800 text-xs border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-600 font-medium"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>

        </div>

      </div>
    </section>
  );
};
