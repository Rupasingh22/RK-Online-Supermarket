import React, { useState, useMemo } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import {
  CATEGORIES,
  BRANDS,
} from '../data/categoriesAndBrands';
import {
  getProductsByCategory,
} from '../data/products';
import type { CategoryId } from '../types';
import { ProductGrid } from '../components/ProductGrid';
import { FilterSidebar } from '../components/FilterSidebar';
import { BrandCard } from '../components/BrandCard';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [searchParams] = useSearchParams();
  const searchFilter = searchParams.get('search') || '';

  // Validate or default category
  const validCategoryId = (categoryId as CategoryId) || 'grocery';
  const category = CATEGORIES.find((c) => c.id === validCategoryId) || CATEGORIES[0];

  // Brands belonging to this category (20 brand collections)
  const categoryBrands = useMemo(() => {
    return BRANDS.filter((b) => b.categoryId === category.id);
  }, [category.id]);

  // All 1,000 products for this category
  const rawProducts = useMemo(() => {
    return getProductsByCategory(category.id);
  }, [category.id]);

  // Subcategory filter state
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500]);
  const [selectedSort, setSelectedSort] = useState<string>('popular');

  // Related categories
  const relatedCategories = useMemo(() => {
    return CATEGORIES.filter((c) => c.id !== category.id).slice(0, 3);
  }, [category.id]);

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    return rawProducts.filter((product) => {
      // Search query filter
      if (searchFilter) {
        const q = searchFilter.toLowerCase();
        const matchesSearch =
          product.name.toLowerCase().includes(q) ||
          product.brandName.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      // Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brandId)) {
        return false;
      }

      // Price filter
      if (
        product.discountedPrice < priceRange[0] ||
        product.discountedPrice > priceRange[1]
      ) {
        return false;
      }

      // Subcategory filter
      if (selectedSubcategory) {
        const subLower = selectedSubcategory.toLowerCase();
        const matchesSub =
          product.name.toLowerCase().includes(subLower) ||
          product.description.toLowerCase().includes(subLower) ||
          Object.values(product.specifications).some((v) =>
            v.toLowerCase().includes(subLower)
          );
        if (!matchesSub) return false;
      }

      return true;
    }).sort((a, b) => {
      if (selectedSort === 'price-low') return a.discountedPrice - b.discountedPrice;
      if (selectedSort === 'price-high') return b.discountedPrice - a.discountedPrice;
      if (selectedSort === 'rating') return b.rating - a.rating;
      if (selectedSort === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
    });
  }, [rawProducts, searchFilter, selectedBrands, priceRange, selectedSubcategory, selectedSort]);

  const toggleBrand = (brandId: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brandId) ? prev.filter((id) => id !== brandId) : [...prev, brandId]
    );
  };

  const handleResetFilters = () => {
    setSelectedBrands([]);
    setPriceRange([0, 1500]);
    setSelectedSort('popular');
    setSelectedSubcategory('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-500">
        <Link to="/" className="hover:text-forest-800 transition">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-400">Category</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-bold text-forest-900">{category.name}</span>
      </nav>

      {/* SECTION 1: CATEGORY SPECIFIC HERO / BANNER */}
      <section className="relative rounded-3xl overflow-hidden bg-forest-950 text-white p-6 sm:p-10 shadow-lg border border-forest-900">
        <div className="absolute inset-0 opacity-20">
          <img
            src={category.bannerImage}
            alt={category.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/85 to-transparent" />

        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-citrus-400 bg-forest-900/80 px-3 py-1 rounded-full border border-forest-700">
            {category.subcategories.length} Subcategories • 20 Brands • 1,000 SKUs
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {category.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {category.tagline}. {category.shortDesc} Hand-graded and guaranteed fresh under the RK 5-point quality seal.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5 text-leaf-400">
              <ShieldCheck className="w-4 h-4" /> 100% Quality Inspected
            </span>
            <span className="flex items-center gap-1.5 text-citrus-400">
              <Sparkles className="w-4 h-4" /> Up to 35% Off
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 2: SUBCATEGORY NAVIGATION PILLS */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Browse by Subcategory
          </h3>
          {selectedSubcategory && (
            <button
              onClick={() => setSelectedSubcategory('')}
              className="text-xs text-citrus-600 font-bold hover:underline"
            >
              Clear subcategory
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedSubcategory('')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              !selectedSubcategory
                ? 'bg-forest-800 text-white shadow-sm'
                : 'bg-white border border-sage-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            All {category.name} ({rawProducts.length})
          </button>
          {category.subcategories.map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubcategory(sub)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                selectedSubcategory === sub
                  ? 'bg-forest-800 text-white shadow-sm'
                  : 'bg-white border border-sage-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 3: FEATURED BRANDS & SUPPLIERS IN THIS CATEGORY (20 Collections) */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-citrus-600 block mb-0.5">
              Certified Suppliers
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Featured Brands & Farm Estates in {category.name}
            </h2>
          </div>
          <span className="text-xs text-slate-400 font-medium">
            20 Collections (50 Products Each)
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {categoryBrands.slice(0, 8).map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      </section>

      {/* SECTION 4: MAIN PRODUCT LISTING GRID WITH SIDEBAR */}
      <section className="pt-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold text-slate-900">
            {selectedSubcategory ? selectedSubcategory : `All ${category.name} Products`}
            {searchFilter && ` matching "${searchFilter}"`}
          </h2>
          <span className="text-xs text-slate-500 font-medium">
            {filteredProducts.length} items available
          </span>
        </div>

        <div className="flex gap-6 items-start">
          <FilterSidebar
            brands={categoryBrands}
            selectedBrands={selectedBrands}
            onToggleBrand={toggleBrand}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
            maxPriceLimit={1500}
            selectedSort={selectedSort}
            onSortChange={setSelectedSort}
            subcategories={category.subcategories}
            selectedSubcategory={selectedSubcategory}
            onSelectSubcategory={setSelectedSubcategory}
            onResetFilters={handleResetFilters}
          />

          <main className="flex-1 min-w-0">
            <ProductGrid products={filteredProducts} itemsPerPage={24} />
          </main>
        </div>
      </section>

      {/* SECTION 5: RELATED CATEGORIES */}
      <section className="bg-cream-100/70 rounded-3xl p-6 sm:p-8 border border-sage-200 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-forest-800 block mb-0.5">
              Explore More
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Frequently Bought With {category.name}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {relatedCategories.map((rc) => (
            <Link
              key={rc.id}
              to={`/category/${rc.id}`}
              className="bg-white p-4 rounded-2xl border border-sage-200 hover:border-forest-600/40 shadow-sm flex items-center gap-3 group transition"
            >
              <img
                src={rc.image}
                alt={rc.name}
                className="w-14 h-14 rounded-xl object-cover shrink-0 group-hover:scale-105 transition"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-forest-800 transition truncate">
                  {rc.name}
                </h4>
                <p className="text-[11px] text-slate-400 truncate">{rc.tagline}</p>
                <span className="text-[10px] font-bold text-forest-700 flex items-center gap-1 mt-1">
                  View 20 Brands <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
