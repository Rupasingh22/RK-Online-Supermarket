import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BRANDS, CATEGORIES } from '../data/categoriesAndBrands';
import { getProductsByBrand } from '../data/products';
import { ProductGrid } from '../components/ProductGrid';
import { FilterSidebar } from '../components/FilterSidebar';
import { ProductCard } from '../components/ProductCard';
import {
  MapPin,
  ShieldCheck,
  ChevronRight,
  Award,
  ArrowRight
} from 'lucide-react';

export const BrandPage: React.FC = () => {
  const { brandId } = useParams<{ brandId: string }>();

  // Find brand
  const brand = BRANDS.find((b) => b.id === brandId) || BRANDS[0];
  const category = CATEGORIES.find((c) => c.id === brand.categoryId) || CATEGORIES[0];

  // 50 products belonging to this brand
  const brandProducts = useMemo(() => {
    return getProductsByBrand(brand.id);
  }, [brand.id]);

  // Slices for Featured, Best Selling, and New Arrivals
  const featured = brandProducts.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = brandProducts.filter((p) => p.isNewArrival).slice(0, 4);

  // Filter state for the full 50-product grid
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500]);
  const [selectedSort, setSelectedSort] = useState<string>('popular');

  const filteredProducts = useMemo(() => {
    return brandProducts
      .filter((p) => p.discountedPrice >= priceRange[0] && p.discountedPrice <= priceRange[1])
      .sort((a, b) => {
        if (selectedSort === 'price-low') return a.discountedPrice - b.discountedPrice;
        if (selectedSort === 'price-high') return b.discountedPrice - a.discountedPrice;
        if (selectedSort === 'rating') return b.rating - a.rating;
        if (selectedSort === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      });
  }, [brandProducts, priceRange, selectedSort]);

  // Other brands in this same category
  const siblingBrands = useMemo(() => {
    return BRANDS.filter((b) => b.categoryId === brand.categoryId && b.id !== brand.id).slice(0, 4);
  }, [brand.categoryId, brand.id]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-500">
        <Link to="/" className="hover:text-forest-800 transition">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/category/${category.id}`} className="hover:text-forest-800 transition">
          {category.name}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-bold text-forest-900">{brand.name}</span>
      </nav>

      {/* BRAND BANNER & LOGO & INTRO */}
      <section className="relative rounded-3xl overflow-hidden bg-forest-950 text-white shadow-xl border border-forest-900">
        <div className="h-48 sm:h-64 relative overflow-hidden">
          <img
            src={brand.bannerImage}
            alt={brand.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/60 to-transparent" />
        </div>

        <div className="p-6 sm:p-8 -mt-16 relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white p-2 border-2 border-forest-700 shadow-xl overflow-hidden shrink-0 flex items-center justify-center">
              <img
                src={brand.logo}
                alt={brand.name}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold text-citrus-400 bg-forest-900 px-2 py-0.5 rounded-full border border-forest-700 uppercase tracking-wider">
                  {category.name} Collection
                </span>
                {brand.verifiedSupplier && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-leaf-300">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Supplier
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                {brand.name}
              </h1>
              <p className="text-xs text-slate-300 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-citrus-400" /> Sourcing Hub: {brand.origin}
              </p>
            </div>
          </div>

          <div className="bg-forest-900/90 rounded-2xl p-4 border border-forest-800 max-w-sm text-xs text-slate-300">
            <p className="leading-relaxed mb-2">{brand.shortIntro}</p>
            <span className="text-leaf-300 font-bold flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> Complete 50-Item Authentic Catalogue
            </span>
          </div>
        </div>
      </section>

      {/* FEATURED & BEST SELLING ROW */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-citrus-600 block mb-0.5">
              Top Highlights
            </span>
            <h2 className="text-xl font-extrabold text-slate-900">
              Featured & Best-Selling from {brand.name}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* NEW ARRIVALS ROW */}
      {newArrivals.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900">
              New Arrivals from {brand.name}
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* COMPLETE 50 PRODUCT CATALOGUE GRID */}
      <section className="pt-4 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900">
            All Products by {brand.name} ({brandProducts.length})
          </h2>
          <span className="text-xs text-slate-500 font-medium">
            Showing all 50 brand SKUs
          </span>
        </div>

        <div className="flex gap-6 items-start">
          <FilterSidebar
            brands={[]}
            selectedBrands={[]}
            onToggleBrand={() => {}}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
            maxPriceLimit={1500}
            selectedSort={selectedSort}
            onSortChange={setSelectedSort}
            onResetFilters={() => {
              setPriceRange([0, 1500]);
              setSelectedSort('popular');
            }}
          />

          <main className="flex-1 min-w-0">
            <ProductGrid products={filteredProducts} itemsPerPage={16} />
          </main>
        </div>
      </section>

      {/* RELATED BRANDS / SUPPLIERS */}
      <section className="bg-cream-100/70 rounded-3xl p-6 sm:p-8 border border-sage-200 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-forest-800 block mb-0.5">
              Related Suppliers
            </span>
            <h3 className="text-lg font-extrabold text-slate-900">
              Other Popular Collections in {category.name}
            </h3>
          </div>
          <Link
            to={`/category/${category.id}`}
            className="text-xs font-bold text-forest-800 hover:text-forest-950 inline-flex items-center gap-1"
          >
            <span>View All 20 Brands</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {siblingBrands.map((sb) => (
            <Link
              key={sb.id}
              to={`/brand/${sb.id}`}
              className="bg-white p-4 rounded-2xl border border-sage-200 hover:border-forest-600/40 shadow-sm flex items-center gap-3 group transition"
            >
              <img
                src={sb.logo}
                alt={sb.name}
                className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-100 group-hover:scale-105 transition"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-forest-800 transition truncate">
                  {sb.name}
                </h4>
                <p className="text-[11px] text-slate-400 truncate">{sb.origin}</p>
                <span className="text-[10px] font-bold text-forest-700 flex items-center gap-0.5 mt-1">
                  50 Products <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
