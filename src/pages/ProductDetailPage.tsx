import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  ShoppingBag,
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Plus,
  Minus,
  CheckCircle2
} from 'lucide-react';
import { getProductById, getProductsByCategory } from '../data/products';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductById(slug || '');
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    addToRecentlyViewed,
    recentlyViewed,
    setIsCartDrawerOpen
  } = useShop();

  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'desc' | 'reviews'>('specs');

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
      addToRecentlyViewed(product);
      setQuantity(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Product Not Found</h2>
        <p className="text-sm text-slate-500 mb-6">The item you are looking for may have been rotated or is out of stock.</p>
        <Link to="/" className="px-6 py-2.5 bg-forest-800 text-white rounded-xl text-xs font-bold">
          Return to Supermarket Homepage
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const relatedProducts = getProductsByCategory(product.categoryId, 4).filter(
    (p) => p.id !== product.id
  );

  const reviews = [
    {
      id: 'rev-1',
      name: 'Sunita Mehra',
      rating: 5,
      date: '2 days ago',
      title: 'Remarkable freshness and clean packaging',
      comment: `Received ${product.name} in pristine condition. Exactly what RK Online Supermarket promised. Will definitely reorder!`
    },
    {
      id: 'rev-2',
      name: 'Vikram Joshi',
      rating: 5,
      date: '1 week ago',
      title: 'Top notch quality benchmark',
      comment: `Aromatic, fresh, and delivered well before the estimated slot. Highly satisfied with the prompt service.`
    },
    {
      id: 'rev-3',
      name: 'Pooja Agarwal',
      rating: 4,
      date: '2 weeks ago',
      title: 'Great value for money',
      comment: `Pricing is lower than our neighbourhood store and the pack size is generous. 10/10 recommended.`
    }
  ];

  const handleBuyNow = () => {
    addToCart(product, quantity);
    setIsCartDrawerOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-500">
        <Link to="/" className="hover:text-forest-800 transition">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/category/${product.categoryId}`} className="hover:text-forest-800 transition capitalize">
          {product.categoryId}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/brand/${product.brandId}`} className="hover:text-forest-800 transition">
          {product.brandName}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-bold text-slate-900 truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Main Product Showcase Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          {/* Large Hero Image */}
          <div className="relative rounded-3xl overflow-hidden bg-cream-50 border border-sage-200 aspect-square">
            <img
              src={selectedImage || product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
            {product.discountPercentage > 0 && (
              <span className="absolute top-4 left-4 bg-citrus-500 text-white text-xs font-black uppercase px-3 py-1 rounded-full shadow-md">
                {product.discountPercentage}% OFF
              </span>
            )}
            <button
              onClick={() => toggleWishlist(product)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 backdrop-blur shadow-md hover:bg-white text-slate-500 transition"
              title="Save to Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-1">
            {product.gallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition shrink-0 ${
                  (selectedImage || product.image) === img
                    ? 'border-forest-800 ring-2 ring-forest-800/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Product Info & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link
                to={`/brand/${product.brandId}`}
                className="text-xs font-bold text-forest-800 hover:text-forest-950 uppercase tracking-wider bg-forest-50 px-2.5 py-1 rounded-md"
              >
                {product.brandName}
              </Link>
              <span className="text-xs text-slate-400">ID: {product.id}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-2">
              {product.name}
            </h1>

            {/* Rating and Stock */}
            <div className="flex items-center gap-3 text-xs mb-4">
              <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-lg font-bold text-amber-800 border border-amber-200">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-400 font-normal">({product.reviewCount} customer reviews)</span>
              </div>
              <span className="text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                In Stock ({product.stockCount} units ready)
              </span>
            </div>

            {/* Price Block */}
            <div className="bg-cream-100/70 p-4 rounded-2xl border border-sage-200 space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-forest-950">
                  ₹{product.discountedPrice}
                </span>
                {product.regularPrice > product.discountedPrice && (
                  <span className="text-base text-slate-400 line-through">
                    ₹{product.regularPrice}
                  </span>
                )}
                <span className="text-xs font-bold text-citrus-600 bg-citrus-50 px-2 py-0.5 rounded border border-citrus-200">
                  Save ₹{product.regularPrice - product.discountedPrice} ({product.discountPercentage}% OFF)
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Inclusive of all taxes • Standard pack: <strong>{product.unit}</strong>
              </p>
            </div>
          </div>

          {/* Quantity Selector & Shopping Actions */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-slate-700">Quantity:</span>
              <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-slate-100 text-slate-600 transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-bold text-xs text-slate-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-slate-100 text-slate-600 transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-xs text-slate-400">
                Total: <strong className="text-slate-800">₹{product.discountedPrice * quantity}</strong>
              </span>
            </div>

            {/* Dual CTAs: Add to Cart & Buy Now */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => addToCart(product, quantity)}
                className="py-3.5 px-6 rounded-2xl bg-forest-800 hover:bg-forest-900 active:scale-98 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Basket</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="py-3.5 px-6 rounded-2xl bg-citrus-500 hover:bg-citrus-600 active:scale-98 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition"
              >
                <Sparkles className="w-4 h-4" />
                <span>Buy Now (Instant Checkout)</span>
              </button>
            </div>
          </div>

          {/* Delivery & Purity Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-slate-600">
            <div className="p-3 bg-white rounded-xl border border-sage-200 flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-forest-700 shrink-0" />
              <div>
                <p className="font-bold text-slate-900 text-[11px]">90-Min Delivery</p>
                <p className="text-[10px] text-slate-400">Direct from local hub</p>
              </div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-sage-200 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-forest-700 shrink-0" />
              <div>
                <p className="font-bold text-slate-900 text-[11px]">100% Quality Checked</p>
                <p className="text-[10px] text-slate-400">5-point verified purity</p>
              </div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-sage-200 flex items-center gap-2.5">
              <RotateCcw className="w-4 h-4 text-forest-700 shrink-0" />
              <div>
                <p className="font-bold text-slate-900 text-[11px]">Instant Return</p>
                <p className="text-[10px] text-slate-400">No questions asked</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TABS: SPECIFICATIONS, DESCRIPTION, REVIEWS */}
      <section className="bg-white rounded-3xl border border-sage-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex border-b border-slate-200 gap-6">
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-3 text-xs sm:text-sm font-bold transition border-b-2 -mb-px ${
              activeTab === 'specs'
                ? 'border-forest-800 text-forest-900'
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            Product Specifications
          </button>
          <button
            onClick={() => setActiveTab('desc')}
            className={`pb-3 text-xs sm:text-sm font-bold transition border-b-2 -mb-px ${
              activeTab === 'desc'
                ? 'border-forest-800 text-forest-900'
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            Detailed Description
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-xs sm:text-sm font-bold transition border-b-2 -mb-px ${
              activeTab === 'reviews'
                ? 'border-forest-800 text-forest-900'
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            Customer Reviews ({reviews.length})
          </button>
        </div>

        {/* Tab 1: Specifications */}
        {activeTab === 'specs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(product.specifications).map(([key, val]) => (
              <div key={key} className="flex justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <span className="font-bold text-slate-700">{key}</span>
                <span className="text-slate-600 text-right">{val}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Description */}
        {activeTab === 'desc' && (
          <div className="space-y-4 max-w-3xl text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>{product.description}</p>
            <p>
              RK Online Supermarket ensures strict cold chain and tamper-evident packaging. All food items undergo rigorous bacteriological and physical checks prior to sorting and dispatch.
            </p>
          </div>
        )}

        {/* Tab 3: Reviews */}
        {activeTab === 'reviews' && (
          <div className="space-y-4 max-w-3xl">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-4 rounded-2xl bg-cream-50 border border-sage-200 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{rev.name}</span>
                  <span className="text-[10px] text-slate-400">{rev.date}</span>
                </div>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400" />
                  ))}
                </div>
                <h5 className="text-xs font-bold text-slate-800">{rev.title}</h5>
                <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Related Products in {product.categoryId.toUpperCase()}
            </h3>
            <Link
              to={`/category/${product.categoryId}`}
              className="text-xs font-bold text-forest-800 hover:text-forest-950 inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* RECENTLY VIEWED PRODUCTS */}
      {recentlyViewed.length > 1 && (
        <section className="space-y-4 pt-4 border-t border-slate-200">
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Recently Viewed Products
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {recentlyViewed
              .filter((p) => p.id !== product.id)
              .slice(0, 4)
              .map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
          </div>
        </section>
      )}
    </div>
  );
};
