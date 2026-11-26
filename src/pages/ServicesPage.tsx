import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Apple,
  Home,
  Coffee,
  Sparkles,
  Search,
  Layers,
  Percent,
  Clock,
  Headphones,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const services = [
    {
      id: "online-grocery",
      title: "Online Grocery Shopping",
      icon: ShoppingBag,
      color: "bg-amber-500",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
      description: "Complete pantry staples from aged basmati rice, MP sharbati atta, unpolished pulses, and pure cold-pressed cooking oils to gourmet spices.",
      highlights: ["Over 1,000 grocery SKUs", "Chemical-free unpolished dals", "Direct from grain millers"]
    },
    {
      id: "fresh-fruits-veg",
      title: "Fresh Fruits & Vegetables",
      icon: Apple,
      color: "bg-leaf-500",
      image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80",
      description: "Morning-harvested crisp Shimla apples, Ratnagiri Alphonso mangoes, vine-ripened tomatoes, and hydroponic greens delivered fresh daily.",
      highlights: ["5-point morning optical sorting", "Zero artificial ripening agents", "Breathable food-grade packing"]
    },
    {
      id: "household-essentials",
      title: "Daily Household Essentials",
      icon: Home,
      color: "bg-indigo-500",
      image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80",
      description: "Everything you need to keep your home gleaming: top detergents, dishwashing liquids, multi-surface sprays, garbage bags, and paper tissues.",
      highlights: ["Eco-friendly options", "Bulk refill value packs", "Trusted home hygiene brands"]
    },
    {
      id: "dairy-bakery",
      title: "Dairy & Bakery Essentials",
      icon: Sparkles,
      color: "bg-blue-500",
      image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80",
      description: "Cold-chain insured dairy products including pasteurized milk, set curd, malai paneer, artisanal cheddar cheese, and pure A2 cow ghee.",
      highlights: ["Chilled delivery at 4°C", "Antibiotic-free fresh milk", "Traditional bilona ghee"]
    },
    {
      id: "snacks-beverages",
      title: "Snacks & Beverages",
      icon: Coffee,
      color: "bg-orange-500",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80",
      description: "From single-origin Assam teas and Arabica cold brews to roasted nuts, potato crisps, traditional namkeens, and Belgian chocolates.",
      highlights: ["Quick evening cravings", "Low-oil healthy baked snacks", "Exotic teas & sparkling coolers"]
    },
    {
      id: "smart-discovery",
      title: "Easy Product Discovery",
      icon: Search,
      color: "bg-teal-500",
      image: "https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?auto=format&fit=crop&w=600&q=80",
      description: "Our lightning-fast instant search index and keyword suggestion algorithm lets you locate items, compare pack sizes, and filter by brand seamlessly.",
      highlights: ["Instant auto-complete search", "Filter by price and popularity", "Detailed nutritional info"]
    },
    {
      id: "smart-categories",
      title: "Smart Shopping Categories",
      icon: Layers,
      color: "bg-forest-600",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
      description: "Thoughtfully organized into seven primary lifestyle categories and 140 brand collections, making weekly grocery shopping effortless and rapid.",
      highlights: ["Clear subcategory tags", "Curated brand showcases", "No clutter or confusion"]
    },
    {
      id: "offers-deals",
      title: "Special Offers & Deals",
      icon: Percent,
      color: "bg-citrus-500",
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80",
      description: "Save big on your household monthly budget with daily flash sales, combo value hampers, and exclusive weekend discounts up to 35% off.",
      highlights: ["Daily fresh deal rotations", "Bundle discounts on staples", "Free delivery for orders above ₹499"]
    },
    {
      id: "convenient-experience",
      title: "Convenient Shopping Experience",
      icon: Clock,
      color: "bg-emerald-600",
      image: "https://images.unsplash.com/photo-1527153857715-3908f2ae5e81?auto=format&fit=crop&w=600&q=80",
      description: "Built for busy schedules: quick 1-click cart addition, persistent saved wishlists, automatic recent view tracking, and simple demo checkout.",
      highlights: ["90-minute urban doorstep drop", "Flexible time slots", "Zero app lag or bloat"]
    },
    {
      id: "customer-support",
      title: "Dedicated Customer Support",
      icon: Headphones,
      color: "bg-rose-500",
      image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=600&q=80",
      description: "Friendly, compassionate human assistance 7 days a week. We stand behind every tomato, milk bottle, and spice pouch with doorstep return assurance.",
      highlights: ["Toll-free 1800-RK-SUPER", "Instant doorstep refunds", "Friendly support champions"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Services Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-citrus-600 bg-cream-100 px-3 py-1 rounded-full border border-sage-200">
          Our Full Service Portfolio
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          10 Comprehensive Supermarket Services Designed Around Your Life
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          From farm-gate sourcing to hyper-fast cold delivery and responsive customer care, discover how RK Online Supermarket delivers superior grocery value every day.
        </p>
      </div>

      {/* The 10 Service Sections in a Rich Responsive Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((srv, idx) => {
          const IconComp = srv.icon;
          return (
            <div
              key={srv.id}
              className="bg-white rounded-3xl border border-sage-200/90 hover:border-forest-600/50 hover:shadow-lg transition-all duration-300 p-6 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-2xl ${srv.color} text-white flex items-center justify-center shadow-md`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                        Service 0{idx + 1}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900">{srv.title}</h3>
                    </div>
                  </div>
                </div>

                <div className="relative h-44 rounded-2xl overflow-hidden mb-4 border border-slate-100">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent" />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {srv.description}
                </p>

                <div className="space-y-1.5 mb-4">
                  {srv.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to="/category/grocery"
                  className="text-xs font-bold text-forest-800 hover:text-forest-950 inline-flex items-center gap-1.5"
                >
                  <span>Explore in catalogue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[10px] font-bold text-citrus-600 bg-cream-100 px-2 py-0.5 rounded-full">
                  Guaranteed Quality
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Service Guarantee Banner */}
      <div className="bg-forest-950 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-leaf-400 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>The RK Supermarket Service Guarantee</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold">Need Custom Bulk Delivery for Your Business or Event?</h3>
          <p className="text-xs text-slate-300">
            We provide scheduled institutional supplies to restaurants, caterers, offices, and residential societies with tailored wholesale billing.
          </p>
        </div>

        <Link
          to="/contact"
          className="px-6 py-3 bg-citrus-500 hover:bg-citrus-600 text-white font-bold text-xs rounded-xl shadow-lg transition shrink-0"
        >
          Send Business Enquiry
        </Link>
      </div>
    </div>
  );
};
