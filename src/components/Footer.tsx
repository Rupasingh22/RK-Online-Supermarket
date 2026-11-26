import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  CheckCircle2,
  Send
} from 'lucide-react';
import { CATEGORIES } from '../data/categoriesAndBrands';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-forest-950 text-slate-300 pt-12 pb-8 border-t border-forest-900 mt-16">
      {/* Top Value Badges Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 border-b border-forest-900/80">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-900 flex items-center justify-center text-leaf-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Fast 90-Min Delivery</h4>
              <p className="text-[11px] text-slate-400">Direct from local cold hubs</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-900 flex items-center justify-center text-leaf-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">100% Quality Checked</h4>
              <p className="text-[11px] text-slate-400">5-point freshness standards</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-900 flex items-center justify-center text-leaf-400 shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Instant Doorstep Return</h4>
              <p className="text-[11px] text-slate-400">No questions asked guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-900 flex items-center justify-center text-leaf-400 shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Dedicated 7-Day Care</h4>
              <p className="text-[11px] text-slate-400">Toll-free 9153832633</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-forest-800 to-leaf-500 flex items-center justify-center text-white shadow font-extrabold text-lg">
                RK
              </div>
              <div>
                <span className="font-extrabold text-lg text-white tracking-tight">RK Online</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-citrus-400 block -mt-1">
                  Supermarket
                </span>
              </div>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Your premier neighborhood grocery and everyday essential marketplace. We connect harvest-fresh farm orchards, artisanal dairies, and trusted household brands directly to your doorstep with speed, purity, and guaranteed value.
            </p>
            <div className="space-y-2 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-leaf-400 shrink-0" />
                <span>Pune, Maharashtra, India</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-leaf-400 shrink-0" />
                <span>91 9153832633</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-leaf-400 shrink-0" />
                <span>care@rkonlinesupermarket.com</span>
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/" className="hover:text-leaf-400 transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-leaf-400 transition">About RK Supermarket</Link></li>
              <li><Link to="/services" className="hover:text-leaf-400 transition">Our Services</Link></li>
              <li><Link to="/contact" className="hover:text-leaf-400 transition">Customer Support & Help</Link></li>
              <li><Link to="/wishlist" className="hover:text-leaf-400 transition">My Saved Wishlist</Link></li>
            </ul>
          </div>

          {/* Column 3: The 7 Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Shop 7 Categories</h4>
            <ul className="space-y-2 text-xs">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link to={`/category/${c.id}`} className="hover:text-leaf-400 transition">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter & Offers */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Weekly Fresh Offers</h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Get notified of weekend fruit box deals, grain harvest discounts, and member-only coupons.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-forest-900 border border-forest-800 rounded-lg px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-leaf-500"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-citrus-500 hover:bg-citrus-600 text-white rounded text-xs font-semibold flex items-center gap-1 transition"
                >
                  <Send className="w-3 h-3" />
                </button>
              </div>
              {isSubscribed && (
                <p className="text-[11px] text-leaf-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed successfully! Welcome to RK.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Legal / Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-forest-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
        <p className="flex items-center gap-1">
          © {new Date().getFullYear()} RK Online Supermarket. Built with excellence & care. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link to="/contact" className="hover:text-white transition">Privacy Policy</Link>
          <span>•</span>
          <Link to="/contact" className="hover:text-white transition">Terms & Conditions</Link>
          <span>•</span>
          <Link to="/contact" className="hover:text-white transition">Refund & Return Policy</Link>
        </div>
      </div>
    </footer>
  );
};
