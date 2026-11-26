import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Heart, Check, Sparkles } from 'lucide-react';
import type { Product } from '../types';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const isWishlisted = isInWishlist(product.id);

  const fallbackImage = 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80';

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = fallbackImage;
  };

  return (
    <div className="group relative bg-white rounded-2xl border border-sage-200/80 hover:border-forest-600/40 hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden">
      {/* Top Badges */}
      <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
        {product.discountPercentage > 0 && (
          <span className="bg-citrus-500 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow-sm">
            {product.discountPercentage}% OFF
          </span>
        )}
        {product.isBestSeller && (
          <span className="bg-forest-800 text-emerald-100 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
            <Sparkles className="w-2.5 h-2.5 text-citrus-400" /> Best Seller
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(product);
        }}
        className={`absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full backdrop-blur-sm transition ${
          isWishlisted
            ? 'bg-rose-50 text-rose-600 shadow-sm'
            : 'bg-white/80 hover:bg-white text-slate-400 hover:text-rose-500 shadow-sm'
        }`}
        title="Save to Wishlist"
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
      </button>

      {/* Product Image Area */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block w-full pt-[80%] bg-cream-50/50 overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          onError={handleImageError}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Product Details Area */}
      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Unit Row */}
          <div className="flex items-center justify-between text-[11px] text-slate-600 mb-1">
            <Link
              to={`/brand/${product.brandId}`}
              className="hover:text-forest-800 font-semibold truncate max-w-[120px]"
            >
              {product.brandName}
            </Link>
            <span className="text-slate-600 font-medium bg-slate-100 px-1.5 py-0.5 rounded text-[10px]">
              {product.unit}
            </span>
          </div>

          {/* Product Title */}
          <Link
            to={`/product/${product.slug}`}
            className="block text-xs sm:text-sm font-bold text-slate-900 hover:text-forest-800 line-clamp-2 transition-colors mb-1.5 leading-snug"
            title={product.name}
          >
            {product.name}
          </Link>

          {/* Rating & Review Count */}
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex items-center gap-0.5 bg-forest-50 px-1.5 py-0.5 rounded text-[10px] font-bold text-forest-800">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
            </div>
            <span className="text-[10px] text-slate-400">
              ({product.reviewCount})
            </span>
            <span className="text-[10px] text-leaf-600 font-medium ml-auto flex items-center gap-0.5">
              <Check className="w-2.5 h-2.5" /> In Stock
            </span>
          </div>
        </div>

        {/* Pricing and Cart Button */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 mt-1">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm sm:text-base font-extrabold text-forest-950">
                ₹{product.discountedPrice}
              </span>
              {product.regularPrice > product.discountedPrice && (
                <span className="text-xs text-slate-400 line-through">
                  ₹{product.regularPrice}
                </span>
              )}
            </div>
            <p className="text-[10px] text-citrus-600 font-bold">
              Save ₹{product.regularPrice - product.discountedPrice}
            </p>
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            className="flex items-center gap-1 px-3 py-1.5 bg-forest-800 hover:bg-forest-900 active:scale-95 text-white rounded-xl text-xs font-bold transition shadow-sm hover:shadow"
            title="Add item to shopping basket"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
