import React, { useState } from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import type { BrandInfo } from '../types';

interface FilterSidebarProps {
  brands: BrandInfo[];
  selectedBrands: string[];
  onToggleBrand: (brandId: string) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  maxPriceLimit: number;
  selectedSort: string;
  onSortChange: (sort: string) => void;
  subcategories?: string[];
  selectedSubcategory?: string;
  onSelectSubcategory?: (sub: string) => void;
  onResetFilters: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  brands,
  selectedBrands,
  onToggleBrand,
  priceRange,
  onPriceChange,
  maxPriceLimit,
  selectedSort,
  onSortChange,
  subcategories,
  selectedSubcategory,
  onSelectSubcategory,
  onResetFilters,
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const sortOptions = [
    { label: 'Popularity & Best Selling', value: 'popular' },
    { label: 'Price: Low to High', value: 'price-low' },
    { label: 'Price: High to Low', value: 'price-high' },
    { label: 'Highest Customer Rating', value: 'rating' },
    { label: 'Newest Arrivals', value: 'newest' },
  ];

  const content = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-forest-800" />
          <h3 className="text-sm font-bold text-slate-900">Filters & Sort</h3>
        </div>
        <button
          onClick={onResetFilters}
          className="text-xs font-semibold text-citrus-600 hover:text-citrus-700 flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Sorting */}
      <div>
        <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
          Sort Products
        </label>
        <div className="space-y-1.5">
          {sortOptions.map((opt) => (
            <label
              key={opt.value}
              className={`flex items-center justify-between p-2 rounded-xl text-xs font-medium cursor-pointer transition ${
                selectedSort === opt.value
                  ? 'bg-forest-50 text-forest-900 font-bold border border-forest-200'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{opt.label}</span>
              <input
                type="radio"
                name="sort"
                value={opt.value}
                checked={selectedSort === opt.value}
                onChange={() => onSortChange(opt.value)}
                className="accent-forest-800 w-3.5 h-3.5"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Subcategories (if provided) */}
      {subcategories && subcategories.length > 0 && (
        <div>
          <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
            Subcategories
          </label>
          <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
            <button
              onClick={() => onSelectSubcategory && onSelectSubcategory('')}
              className={`w-full text-left p-2 rounded-xl text-xs font-medium transition ${
                !selectedSubcategory
                  ? 'bg-forest-50 text-forest-900 font-bold border border-forest-200'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              All Subcategories
            </button>
            {subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => onSelectSubcategory && onSelectSubcategory(sub)}
                className={`w-full text-left p-2 rounded-xl text-xs font-medium transition ${
                  selectedSubcategory === sub
                    ? 'bg-forest-50 text-forest-900 font-bold border border-forest-200'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Range Filter */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Price Range
          </label>
          <span className="text-xs font-bold text-forest-800">
            ₹{priceRange[0]} - ₹{priceRange[1]}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max={maxPriceLimit}
          step="10"
          value={priceRange[1]}
          onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
          className="w-full accent-forest-800 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
          <span>₹0</span>
          <span>₹{maxPriceLimit}</span>
        </div>
      </div>

      {/* Brands & Suppliers Filter (20 collections) */}
      {brands.length > 0 && (
        <div>
          <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
            Brands & Suppliers ({brands.length})
          </label>
          <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
            {brands.map((b) => (
              <label
                key={b.id}
                className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-slate-50 text-xs text-slate-700 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(b.id)}
                  onChange={() => onToggleBrand(b.id)}
                  className="rounded accent-forest-800 w-3.5 h-3.5"
                />
                <span className="truncate">{b.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 bg-white rounded-2xl border border-sage-200 p-5 shadow-sm shrink-0 self-start">
        {content}
      </aside>

      {/* Mobile Filter Floating Trigger */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="flex items-center gap-2 px-5 py-3 bg-forest-900 text-white rounded-full font-bold text-xs shadow-xl active:scale-95 transition"
        >
          <Filter className="w-4 h-4 text-citrus-400" />
          <span>Filters & Sort</span>
          {selectedBrands.length > 0 && (
            <span className="bg-citrus-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-[10px]">
              {selectedBrands.length}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <div
            onClick={() => setIsMobileOpen(false)}
            className="absolute inset-0 bg-forest-950/60 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-sm bg-white p-5 overflow-y-auto flex flex-col justify-between">
              <div>
                <div className="flex justify-end mb-2">
                  <button
                    onClick={() => setIsMobileOpen(false)}
                    className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                  >
                    ✕
                  </button>
                </div>
                {content}
              </div>
              <div className="pt-4 border-t border-slate-200 mt-6">
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="w-full py-2.5 bg-forest-800 text-white text-xs font-bold rounded-xl shadow"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
