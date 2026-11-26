import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Search,
  Star,
  Quote,
  CheckCircle2,
  Tag,
  Percent,
  Clock,
  Send
} from 'lucide-react';
import { CATEGORIES, BRANDS } from '../data/categoriesAndBrands';
import {
  getDailyDeals,
  getFeaturedProducts,
  getProductsByCategory,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { CategoryCard } from '../components/CategoryCard';
import { BrandCard } from '../components/BrandCard';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [heroSearch, setHeroSearch] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Data slices for sections
  const dailyDeals = getDailyDeals(8);
  const bestSellers = getFeaturedProducts(8);
  const freshFruits = getProductsByCategory('fruits', 4);
  const freshVeg = getProductsByCategory('vegetables', 4);
  const freshProduce = [...freshFruits, ...freshVeg];
  const popularBrands = BRANDS.slice(0, 8);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigate(`/category/grocery?search=${encodeURIComponent(heroSearch.trim())}`);
    }
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSuccess(false), 4000);
    }
  };

  const testimonials = [
    {
      name: "Ananya Sharma",
      role: "Verified RK Club Member",
      comment: "The Shimla apples and fresh palak greens were delivered within 50 minutes, crisp as if picked from an orchard. Never buying groceries elsewhere!",
      rating: 5,
      city: "Bangalore"
    },
    {
      name: "Rajesh Kulkarni",
      role: "Home Chef & Food Blogger",
      comment: "Finding unpolished organic dals and aged biryani basmati with authentic GI tags in one marketplace is incredible. Superb pricing and packaging.",
      rating: 5,
      city: "Pune"
    },
    {
      name: "Meera Venkatesh",
      role: "Mother & Nutritionist",
      comment: "The dairy section is immaculate! Malai paneer and cultured curd arrive chilled in insulated packs. RK Supermarket has raised the bar.",
      rating: 5,
      city: "Chennai"
    }
  ];

  return (
    <div className="space-y-12">
      {/* SECTION 1: HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 my-4 shadow-xl">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#4ade80_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-800/80 border border-leaf-500/30 text-leaf-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-citrus-400" />
              <span>Direct From Orchards & Certified FMCG Hubs</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Freshness You Can Taste,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-leaf-400 to-citrus-400">
                Purity You Can Trust.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Welcome to <strong>RK Online Supermarket</strong>. Explore our 7,000+ hand-curated grocery essentials, crisp organic fruits, morning harvest vegetables, artisanal dairy, and branded household supplies.
            </p>

            {/* Quick Hero Search */}
            <form onSubmit={handleHeroSearch} className="flex items-center max-w-md bg-white rounded-2xl p-1 shadow-lg">
              <div className="pl-3 text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search rice, mangoes, milk, ghee, snacks..."
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                className="w-full text-xs sm:text-sm text-slate-800 px-3 py-2 outline-none rounded-xl"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-citrus-500 hover:bg-citrus-600 text-white font-bold text-xs rounded-xl transition shrink-0"
              >
                Search
              </button>
            </form>

            {/* CTAs & Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
              <Link
                to="/category/grocery"
                className="px-5 py-2.5 bg-leaf-500 hover:bg-leaf-600 text-forest-950 font-bold rounded-xl transition shadow-md flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop All Grocery</span>
              </Link>
              <span className="flex items-center gap-1.5 text-leaf-300">
                <Truck className="w-4 h-4" /> 90-Min Delivery
              </span>
              <span className="flex items-center gap-1.5 text-citrus-300">
                <Percent className="w-4 h-4" /> Up to 35% Off Deals
              </span>
            </div>
          </div>

          {/* Hero Visual Card Right */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-forest-700/60 group">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
                alt="RK Online Supermarket Basket"
                className="w-full h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 text-slate-900 shadow-xl border border-white/40 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-citrus-600 uppercase tracking-wider block">
                    Morning Harvest Alert
                  </span>
                  <p className="text-xs font-extrabold">Ratnagiri Alphonso & Fresh Shimla Apples</p>
                  <p className="text-[11px] text-slate-500">Inspected & packed at 5:00 AM</p>
                </div>
                <Link
                  to="/category/fruits"
                  className="px-3 py-1.5 bg-forest-800 text-white rounded-xl text-xs font-bold hover:bg-forest-900 transition shrink-0"
                >
                  Shop Fresh
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SEVEN CATEGORY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 text-citrus-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Tag className="w-3.5 h-3.5" /> Comprehensive Marketplace
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Shop by 7 Main Categories
            </h2>
          </div>
          <span className="text-xs text-slate-500 hidden sm:block">
            140 brand collections & 7,000 products
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
          {/* Quick link highlight card */}
          <div className="bg-gradient-to-br from-forest-900 to-forest-800 rounded-2xl p-6 text-white flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-citrus-400">
                Purity Promise
              </span>
              <h3 className="text-lg font-bold mt-1 mb-2">Can't decide where to begin?</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Check our curated daily staples or browse all 20 supplier collections for fresh farm deliveries.
              </p>
            </div>
            <Link
              to="/category/grocery"
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-leaf-300 hover:text-white"
            >
              <span>Explore All Supermarket Categories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: DAILY ESSENTIALS & BEST DEALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-cream-100/60 rounded-3xl py-8 border border-sage-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-citrus-600 uppercase tracking-wider mb-1">
              <Percent className="w-4 h-4" /> Unbeatable Supermarket Discounts
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Daily Essentials & Best Deals
            </h2>
            <p className="text-xs text-slate-500">
              Limited-time discounts of 20% to 35% on certified household staples and packaged foods.
            </p>
          </div>
          <Link
            to="/category/grocery"
            className="text-xs font-bold text-forest-800 hover:text-forest-950 inline-flex items-center gap-1 shrink-0"
          >
            <span>View All Daily Deals</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {dailyDeals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 4: FRESH FRUITS & VEGETABLES COLLECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-forest-700 uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5 text-leaf-500" /> 100% Farm-Gate Fresh Harvest
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Fresh Fruits & Vegetables Collection
            </h2>
            <p className="text-xs text-slate-500">
              Sourced from Ooty, Kashmir, Nashik, and Konkan orchards with strict zero-chemical grading.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/category/fruits"
              className="px-3 py-1.5 rounded-xl bg-forest-50 text-forest-800 text-xs font-bold hover:bg-forest-100 transition"
            >
              Shop Fruits
            </Link>
            <Link
              to="/category/vegetables"
              className="px-3 py-1.5 rounded-xl bg-forest-50 text-forest-800 text-xs font-bold hover:bg-forest-100 transition"
            >
              Shop Vegetables
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {freshProduce.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 5: POPULAR GROCERY BRANDS & SUPPLIERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-forest-700" /> Verified FMCG & Farm Partners
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Popular Grocery Brands & Sourcing Estates
            </h2>
          </div>
          <Link
            to="/category/grocery"
            className="text-xs font-bold text-forest-800 hover:text-forest-950 inline-flex items-center gap-1"
          >
            <span>See all 140 collections</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {popularBrands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      </section>

      {/* SECTION 6: BEST-SELLING PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> Rated 4.5+ By Shoppers
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Best-Selling Supermarket Products
            </h2>
          </div>
          <Link
            to="/category/dairy"
            className="text-xs font-bold text-forest-800 hover:text-forest-950 inline-flex items-center gap-1"
          >
            <span>Browse More</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 7: TODAY'S SPECIAL OFFERS & DISCOUNT BANNERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Banner 1 */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-600 to-citrus-600 p-6 sm:p-8 text-white shadow-lg flex flex-col justify-between">
            <div className="relative z-10 max-w-sm">
              <span className="bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full inline-block mb-3">
                Weekend Pantry Stock-Up
              </span>
              <h3 className="text-xl sm:text-2xl font-black leading-tight mb-2">
                Flat 25% Off on Organic Flours & Cold-Pressed Oils
              </h3>
              <p className="text-xs text-amber-100 mb-4 leading-relaxed">
                Stock your kitchen with stone-ground atta, pure mustard oil, and premium pulses with zero adulteration.
              </p>
              <Link
                to="/category/grocery"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-slate-900 font-bold text-xs rounded-xl hover:bg-amber-50 transition shadow"
              >
                <span>Shop Grocery Staples</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px]" />
          </div>

          {/* Banner 2 */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-forest-900 to-forest-800 p-6 sm:p-8 text-white shadow-lg flex flex-col justify-between">
            <div className="relative z-10 max-w-sm">
              <span className="bg-leaf-500/20 text-leaf-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full inline-block mb-3">
                Chilled Dairy Express
              </span>
              <h3 className="text-xl sm:text-2xl font-black leading-tight mb-2">
                Buy 2 Fresh Paneer Packs & Get Greek Yogurt Free
              </h3>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Insulated cold-chain delivery guarantees your paneer, milk, butter, and cheese arrive chilled at 4°C.
              </p>
              <Link
                to="/category/dairy"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-leaf-500 text-forest-950 font-bold text-xs rounded-xl hover:bg-leaf-400 transition shadow"
              >
                <span>Shop Fresh Dairy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px]" />
          </div>
        </div>
      </section>

      {/* SECTION 8: WHY SHOP WITH RK ONLINE SUPERMARKET */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-forest-800 uppercase tracking-widest block mb-1">
            Our Quality Standard
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
            Why Shop with RK Online Supermarket?
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            We operate our own state-of-the-art cold-storage hubs and partner directly with growers to eliminate middlemen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl border border-sage-200 p-5 shadow-sm text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-800 flex items-center justify-center mb-3">
              <Truck className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">90-Minute Delivery</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Real-time dispatched micro-fulfillment centers ensure your order reaches your door fast and fresh.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-sage-200 p-5 shadow-sm text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-leaf-50 text-leaf-600 flex items-center justify-center mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">5-Point Quality Check</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every apple, vegetable, and dairy batch is inspected for weight, aroma, temperature, and skin integrity.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-sage-200 p-5 shadow-sm text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
              <Tag className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">Fair Wholesale Pricing</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              By working straight with farmers and FMCG mills, we pass up to 30% direct savings to your shopping cart.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-sage-200 p-5 shadow-sm text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-3">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">Instant Doorstep Returns</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Not satisfied with any item? Hand it right back to the delivery rider for instant credit back.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 9: CUSTOMER TESTIMONIALS & REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-cream-100/60 rounded-3xl py-10 border border-sage-200">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold text-citrus-600 uppercase tracking-widest block mb-1">
            Community Love
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
            What Our Valued Shoppers Say
          </h2>
          <p className="text-xs text-slate-500">
            Over 250,000 satisfied households trust RK Online Supermarket for their daily nourishment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-sage-200 flex flex-col justify-between">
              <div>
                <Quote className="w-6 h-6 text-forest-300 mb-3" />
                <p className="text-xs text-slate-600 leading-relaxed italic mb-4">
                  "{t.comment}"
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-2">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <h4 className="text-xs font-bold text-slate-900">{t.name}</h4>
                <p className="text-[11px] text-slate-400">{t.role} • {t.city}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 10: NEWSLETTER SUBSCRIPTION & FINAL SHOPPING CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-forest-950 via-forest-900 to-forest-800 rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="bg-citrus-500 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full inline-block">
              Welcome Bonus: Extra ₹150 OFF
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              Ready to Upgrade Your Daily Grocery Shopping?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Subscribe to the RK Supermarket bulletin for early notifications on weekend fruit arrivals, bulk grain deals, and exclusive coupons.
            </p>

            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row items-center justify-center gap-2 max-w-md mx-auto pt-2">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full sm:w-auto flex-1 bg-white text-xs sm:text-sm text-slate-800 px-4 py-3 rounded-xl outline-none"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-citrus-500 hover:bg-citrus-600 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2"
              >
                <span>Get Offers</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {newsletterSuccess && (
              <p className="text-xs text-leaf-400 font-bold flex items-center justify-center gap-1 pt-2">
                <CheckCircle2 className="w-4 h-4" /> Thank you for subscribing! Your ₹150 voucher code is: <strong>RKWELCOME150</strong>
              </p>
            )}

            <div className="pt-4 flex items-center justify-center gap-6 text-[11px] text-slate-400">
              <span className="flex items-center gap-1">✓ No Spam Ever</span>
              <span className="flex items-center gap-1">✓ One-Click Unsubscribe</span>
              <span className="flex items-center gap-1">✓ Free Weekly Recipes</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
