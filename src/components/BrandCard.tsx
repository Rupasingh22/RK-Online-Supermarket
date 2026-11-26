import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin, ArrowRight } from 'lucide-react';
import type { BrandInfo } from '../types';

interface BrandCardProps {
  brand: BrandInfo;
}

export const BrandCard: React.FC<BrandCardProps> = ({ brand }) => {
  return (
    <Link
      to={`/brand/${brand.id}`}
      className="group relative bg-white rounded-2xl border border-sage-200/80 hover:border-forest-600/50 hover:shadow-lg transition-all duration-300 p-4 flex flex-col justify-between"
    >
      <div>
        {/* Brand Logo & Verification Badge */}
        <div className="flex items-center justify-between mb-3">
          <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 bg-cream-50 p-1 flex items-center justify-center shrink-0">
            <img
              src={brand.logo}
              alt={brand.name}
              className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
            />
          </div>
          {brand.verifiedSupplier && (
            <span className="flex items-center gap-1 text-[10px] font-bold text-forest-800 bg-forest-50 px-2 py-0.5 rounded-full border border-forest-100">
              <ShieldCheck className="w-3 h-3 text-leaf-500" /> Verified
            </span>
          )}
        </div>

        {/* Brand Name & Origin */}
        <h3 className="text-sm font-bold text-slate-900 group-hover:text-forest-800 transition-colors line-clamp-1 mb-1">
          {brand.name}
        </h3>
        <p className="text-[11px] text-slate-400 flex items-center gap-1 mb-2">
          <MapPin className="w-3 h-3 text-slate-400" />
          <span className="truncate">{brand.origin}</span>
        </p>

        {/* Short Intro */}
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
          {brand.shortIntro}
        </p>
      </div>

      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-forest-700 group-hover:text-forest-900">
        <span>50 Products Available</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
};
