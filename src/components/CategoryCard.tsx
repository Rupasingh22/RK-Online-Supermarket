import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { CategoryInfo } from '../types';

interface CategoryCardProps {
  category: CategoryInfo;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/category/${category.id}`}
      className="group relative bg-white rounded-2xl border border-sage-200 overflow-hidden hover:border-forest-600/50 hover:shadow-xl transition-all duration-300 flex flex-col"
    >
      {/* Visual Image with Gradient Overlay */}
      <div className="relative pt-[60%] sm:pt-[65%] overflow-hidden bg-cream-100">
        <img
          src={category.image}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/20 to-transparent" />

        <div className="absolute bottom-3 left-3 right-3 text-white">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-citrus-300 block mb-0.5">
            20 Collections
          </span>
          <h3 className="text-base sm:text-lg font-extrabold text-white leading-tight">
            {category.name}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-3.5 flex-1 flex flex-col justify-between bg-white">
        <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
          {category.shortDesc}
        </p>

        {/* Subcategories tags preview */}
        <div className="flex flex-wrap gap-1 mb-3">
          {category.subcategories.slice(0, 3).map((sub) => (
            <span
              key={sub}
              className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium truncate max-w-[130px]"
            >
              {sub}
            </span>
          ))}
          <span className="text-[10px] text-forest-700 font-bold px-1 py-0.5">
            +{category.subcategories.length - 3} more
          </span>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-bold text-forest-800 group-hover:text-forest-950">
          <span>Explore Category</span>
          <div className="w-6 h-6 rounded-full bg-forest-50 group-hover:bg-forest-100 flex items-center justify-center transition-transform group-hover:translate-x-1">
            <ArrowRight className="w-3.5 h-3.5 text-forest-800" />
          </div>
        </div>
      </div>
    </Link>
  );
};
