import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Search,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  ShieldCheck,
  PhoneCall,
  Clock,
  ArrowRight
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/categoriesAndBrands';
import { getAllProducts } from '../data/products';
import type { Product } from '../types';

export const Header: React.FC = () => {
  const { cartCount, wishlistCount, setIsCartDrawerOpen } = useShop();
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const categoryMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close menus when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCategoryOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  // Handle outside click for search suggestions & category dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(event.target as Node)) {
        setIsCategoryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Quick live search suggestions
  useEffect(() => {
    if (searchQuery.trim().length >= 2) {
      const all = getAllProducts();
      const q = searchQuery.toLowerCase();
      const filtered = all
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brandName.toLowerCase().includes(q) ||
            p.categoryId.toLowerCase().includes(q)
        )
        .slice(0, 6);
      setSearchResults(filtered);
      setIsSearchOpen(true);
    } else {
      setSearchResults([]);
      setIsSearchOpen(false);
    }
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/category/grocery?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Category', path: '#category-dropdown', isDropdown: true },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-sage-200">
      {/* Top Banner Bar */}
      <div className="bg-forest-950 text-emerald-100 text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-medium">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-citrus-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Super Fast Delivery: Within 90 Minutes across city limits</span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-leaf-400" />
              <span>100% Quality Assurance & Farm Gate Freshness</span>
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> 7:00 AM - 10:00 PM (Daily)
            </span>
            <span className="text-slate-500">|</span>
            <span className="flex items-center gap-1 hover:text-white transition">
              <PhoneCall className="w-3.5 h-3.5" /> Support: 1800-RK-SUPER
            </span>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-forest-900 via-forest-800 to-leaf-500 flex items-center justify-center text-white shadow-md shadow-forest-900/20 group-hover:scale-105 transition-transform">
              <span className="font-extrabold text-xl tracking-tight">RK</span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl text-forest-950 tracking-tight leading-none group-hover:text-forest-700 transition-colors">
                RK Online
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-citrus-600 leading-tight">
                Supermarket
              </span>
            </div>
          </Link>

          {/* Centered Search Bar */}
          <div ref={searchRef} className="relative flex-1 max-w-lg hidden lg:block">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search 7,000+ groceries, fresh fruits, vegetables, snacks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim().length >= 2 && setIsSearchOpen(true)}
                className="w-full bg-cream-100/80 hover:bg-cream-100 focus:bg-white text-sm text-slate-800 rounded-full pl-11 pr-24 py-2 border border-sage-200 focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20 outline-none transition-all placeholder:text-slate-400"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3 py-1 bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold rounded-full transition shadow-sm"
              >
                Search
              </button>
            </form>

            {/* Quick Live Search Suggestions Dropdown */}
            {isSearchOpen && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-sage-200 overflow-hidden z-50">
                <div className="p-2 divide-y divide-slate-100">
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center gap-3 p-2 hover:bg-forest-50/70 rounded-xl transition"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-10 h-10 object-cover rounded-lg shrink-0 border border-slate-100"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-800 truncate">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {product.brandName} • {product.unit}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-forest-800">
                          ₹{product.discountedPrice}
                        </span>
                        <span className="text-[10px] text-slate-400 line-through block">
                          ₹{product.regularPrice}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="p-2 bg-cream-50 text-center border-t border-slate-100">
                  <button
                    onClick={handleSearchSubmit}
                    className="text-xs font-semibold text-forest-800 hover:text-forest-950 inline-flex items-center gap-1"
                  >
                    View all matching results ({searchResults.length}+) <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              if (link.isDropdown) {
                return (
                  <div key={link.name} ref={categoryMenuRef} className="relative">
                    <button
                      onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
                        isCategoryOpen || location.pathname.startsWith('/category')
                          ? 'text-forest-800 bg-forest-50'
                          : 'text-slate-700 hover:text-forest-800 hover:bg-cream-100'
                      }`}
                    >
                      <span>Category</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isCategoryOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Exact 7 Categories Dropdown */}
                    {isCategoryOpen && (
                      <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-sage-200 p-2 z-50">
                        <div className="px-3 py-2 border-b border-slate-100">
                          <p className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                            Shop 7 Main Categories
                          </p>
                        </div>
                        <div className="py-1 space-y-0.5">
                          {CATEGORIES.map((cat) => (
                            <Link
                              key={cat.id}
                              to={`/category/${cat.id}`}
                              onClick={() => setIsCategoryOpen(false)}
                              className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-forest-50 transition group"
                            >
                              <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-8 h-8 rounded-lg object-cover border border-slate-200 group-hover:scale-105 transition"
                              />
                              <div className="flex-1">
                                <p className="text-sm font-bold text-slate-800 group-hover:text-forest-800 transition">
                                  {cat.name}
                                </p>
                                <p className="text-[11px] text-slate-500 truncate max-w-[170px]">
                                  {cat.tagline}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
                    isActive(link.path)
                      ? 'text-forest-800 bg-forest-50'
                      : 'text-slate-700 hover:text-forest-800 hover:bg-cream-100'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons: Wishlist, Cart & Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className="relative p-2 rounded-full text-slate-700 hover:text-forest-800 hover:bg-cream-100 transition"
              title="Your Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Icon with Live Item Count */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative flex items-center gap-2 bg-forest-800 hover:bg-forest-900 text-white px-3.5 py-2 rounded-full transition shadow-sm hover:shadow"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-bold hidden sm:inline">Cart</span>
              <span className="bg-citrus-500 text-white text-[11px] font-bold px-1.5 py-0.2 rounded-full min-w-[20px] text-center">
                {cartCount}
              </span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-cream-100 md:hidden"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="pb-3 lg:hidden">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search groceries, fruits, milk, snacks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-cream-100 text-sm text-slate-800 rounded-xl pl-10 pr-20 py-2 border border-sage-200 outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-forest-800 text-white text-xs font-semibold rounded-lg"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-sage-200 bg-white px-4 py-4 space-y-3 animate-fadeIn">
          <div className="flex flex-col space-y-1">
            <Link
              to="/"
              className={`px-3 py-2 rounded-lg text-base font-semibold ${
                isActive('/') ? 'bg-forest-50 text-forest-800' : 'text-slate-800'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`px-3 py-2 rounded-lg text-base font-semibold ${
                isActive('/about') ? 'bg-forest-50 text-forest-800' : 'text-slate-800'
              }`}
            >
              About
            </Link>
            <Link
              to="/services"
              className={`px-3 py-2 rounded-lg text-base font-semibold ${
                isActive('/services') ? 'bg-forest-50 text-forest-800' : 'text-slate-800'
              }`}
            >
              Services
            </Link>
            <div className="pt-2 pb-1 px-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Categories (7)
              </p>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.id}`}
                    className="flex items-center gap-2 p-2 rounded-lg bg-cream-50 text-xs font-bold text-slate-800 hover:bg-forest-50 hover:text-forest-800"
                  >
                    <img src={cat.image} alt={cat.name} className="w-6 h-6 rounded object-cover" />
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>
            <Link
              to="/contact"
              className={`px-3 py-2 rounded-lg text-base font-semibold ${
                isActive('/contact') ? 'bg-forest-50 text-forest-800' : 'text-slate-800'
              }`}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
