import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  Heart,
  Users,
  Target,
  Eye,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* SECTION 1: BRAND INTRODUCTION */}
      <section className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-citrus-600 bg-cream-100 px-3 py-1 rounded-full border border-sage-200">
          About RK Online Supermarket
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Redefining Daily Essentials Through Freshness, Integrity & Convenience
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Founded on the uncompromising principle that every household deserves farm-grade nutrition, pure pantry staples, and transparent grocery pricing, RK Online Supermarket has grown from a regional sourcing initiative into an industry-leading marketplace servicing hundreds of thousands of satisfied families.
        </p>
      </section>

      {/* SECTION 2: OUR STORY */}
      <section className="bg-white rounded-3xl border border-sage-200 p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-800">
            Chapter 01 • The Beginning
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
            From Direct Orchard Relationships to 7,000 Everyday Essentials
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Our journey started when our founders recognized a deep disconnect in the conventional grocery supply chain: farm produce spent up to 5 days in transition across open-air mandis, losing essential nutrients and crispness before reaching kitchen tables.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            RK Supermarket inverted that model by investing in hyper-local temperature-controlled cold hubs, directly contracting with over 140 trusted farm estates and certified manufacturers, and establishing rapid 90-minute urban dispatch systems.
          </p>
        </div>
        <div className="lg:col-span-6">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
            alt="RK Supermarket Team and Produce"
            className="rounded-2xl object-cover w-full h-80 shadow-md border border-slate-200"
          />
        </div>
      </section>

      {/* SECTION 3 & 4: MISSION & VISION */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mission */}
        <div className="bg-forest-950 text-white rounded-3xl p-8 shadow-lg flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-forest-800 text-leaf-400 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold">Our Mission</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              To deliver pristine, 100% wholesome food and household supplies to modern families through direct-from-source relationships, ethical pricing, and zero-compromise cold-chain logistics.
            </p>
          </div>
          <div className="pt-6 border-t border-forest-900 mt-6 flex items-center gap-2 text-xs text-leaf-300 font-semibold">
            <CheckCircle2 className="w-4 h-4" /> 100% Traceability From Seed to Kitchen
          </div>
        </div>

        {/* Vision */}
        <div className="bg-gradient-to-br from-cream-100 to-sage-100 text-slate-900 rounded-3xl p-8 shadow-sm border border-sage-200 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-forest-800 text-white flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold">Our Vision</h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              To be the nation’s most reliable, technologically sophisticated, and community-centered online supermarket, setting a new benchmark for grocery freshness, environmental sustainability, and customer joy.
            </p>
          </div>
          <div className="pt-6 border-t border-slate-300 mt-6 flex items-center gap-2 text-xs text-forest-900 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-forest-800" /> Sustainable Eco-Packaging Across All Orders
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR COMMITMENT TO FRESHNESS */}
      <section className="bg-forest-50/70 border border-forest-200 rounded-3xl p-8 sm:p-10 space-y-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 mb-2">
            Our Strict Commitment to Morning Farm Freshness
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            We don’t maintain weeks-old fruit stockpiles. Fresh apples, greens, tomatoes, and herbs undergo daily early morning sorting before dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-2xl border border-forest-100 shadow-sm">
            <div className="text-2xl font-black text-forest-800 mb-1">4:30 AM</div>
            <h4 className="text-xs font-bold text-slate-900 mb-1">Farm Gate Inwarding</h4>
            <p className="text-xs text-slate-500">Chilled transport arrives from partner agricultural cooperatives directly to our micro-hubs.</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-forest-100 shadow-sm">
            <div className="text-2xl font-black text-forest-800 mb-1">6:00 AM</div>
            <h4 className="text-xs font-bold text-slate-900 mb-1">5-Point Optical & Temp Inspection</h4>
            <p className="text-xs text-slate-500">Every crate is checked for blemish-free skin, Brix sugar level, firmness, and core temperature.</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-forest-100 shadow-sm">
            <div className="text-2xl font-black text-forest-800 mb-1">7:00 AM</div>
            <h4 className="text-xs font-bold text-slate-900 mb-1">Breathable Eco-Packing</h4>
            <p className="text-xs text-slate-500">Produce is placed into ventilated food-grade cartons that preserve crisp natural texture.</p>
          </div>
        </div>
      </section>

      {/* SECTION 6: PRODUCT QUALITY APPROACH */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1">
          <img
            src="https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?auto=format&fit=crop&w=800&q=80"
            alt="Quality Laboratory Checks"
            className="rounded-3xl object-cover w-full h-80 shadow-md border border-slate-200"
          />
        </div>
        <div className="lg:col-span-7 space-y-4 order-1 lg:order-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Scientific Quality Approach & Zero-Adulteration Purity
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Adulteration in edible oils, chemical wax coatings on fruits, and artificial polishing of lentils have become widespread in unorganized markets. RK Online Supermarket enforces laboratory-verified standards across every category.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-700"><strong>Unpolished Pulses:</strong> Retains 100% natural seed husk, dietary fiber, and plant proteins.</p>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-700"><strong>Cold-Pressed Edibles:</strong> Extracted without chemical solvents to protect volatile antioxidants.</p>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-700"><strong>Insulated 4°C Dairy:</strong> Continuous chilled transit ensures paneer and curd remain active and sweet.</p>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-700"><strong>Genuine FMCG Sourcing:</strong> 100% official brand partnerships with verified batch dates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CUSTOMER-FIRST PHILOSOPHY */}
      <section className="bg-white rounded-3xl border border-sage-200 p-8 shadow-sm space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Our Customer-First Philosophy
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
          We consider ourselves guests in your household. If an avocado isn't perfectly ripe or a milk bottle was placed in error, we believe you shouldn't have to navigate complicated support tickets. Our customer policy is simple: <strong>Instant Doorstep Resolution</strong>.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-cream-50 rounded-2xl border border-sage-200">
            <Heart className="w-5 h-5 text-rose-500 mb-2" />
            <h4 className="text-xs font-bold text-slate-900 mb-1">No-Questions Return</h4>
            <p className="text-[11px] text-slate-500">Hand back any unsatisfactory item to the delivery partner immediately.</p>
          </div>
          <div className="p-4 bg-cream-50 rounded-2xl border border-sage-200">
            <Users className="w-5 h-5 text-forest-700 mb-2" />
            <h4 className="text-xs font-bold text-slate-900 mb-1">Human Phone Support</h4>
            <p className="text-[11px] text-slate-500">Real customer care specialists ready on toll-free 1800-RK-SUPER daily.</p>
          </div>
          <div className="p-4 bg-cream-50 rounded-2xl border border-sage-200">
            <Award className="w-5 h-5 text-amber-500 mb-2" />
            <h4 className="text-xs font-bold text-slate-900 mb-1">Lowest Price Guarantee</h4>
            <p className="text-[11px] text-slate-500">We match and beat local supermarket shelf prices with our direct sourcing.</p>
          </div>
        </div>
      </section>

      {/* SECTION 8: SHOPPING CONVENIENCE */}
      <section className="bg-forest-950 text-white rounded-3xl p-8 sm:p-10 space-y-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-1 mb-2">
            Effortless Shopping Convenience Built Around You
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Whether browsing on a phone during your commute or organizing weekend meal plans on desktop, RK Supermarket offers responsive speed and zero friction.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-forest-900 border border-forest-800 text-center">
            <div className="text-xl font-bold text-leaf-400 mb-1">90 Mins</div>
            <p className="text-xs font-semibold text-white">Ultra-Fast Dispatch</p>
          </div>
          <div className="p-4 rounded-2xl bg-forest-900 border border-forest-800 text-center">
            <div className="text-xl font-bold text-leaf-400 mb-1">7,000+</div>
            <p className="text-xs font-semibold text-white">Pantry SKUs</p>
          </div>
          <div className="p-4 rounded-2xl bg-forest-900 border border-forest-800 text-center">
            <div className="text-xl font-bold text-leaf-400 mb-1">₹499</div>
            <p className="text-xs font-semibold text-white">Free Delivery Cap</p>
          </div>
          <div className="p-4 rounded-2xl bg-forest-900 border border-forest-800 text-center">
            <div className="text-xl font-bold text-leaf-400 mb-1">7 Days</div>
            <p className="text-xs font-semibold text-white">Morning to Night</p>
          </div>
        </div>
      </section>

      {/* SECTION 9: WHY CHOOSE RK SUPERMARKET SUMMARY */}
      <section className="bg-cream-100/70 border border-sage-200 rounded-3xl p-8 sm:p-10">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 mb-6">
          The RK Supermarket Difference at a Glance
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-700">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-forest-950 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-forest-700" /> Transparent Origin
            </h4>
            <p className="text-slate-500 leading-relaxed">
              We clearly disclose each product's sourcing origin, whether it’s Kinnaur apples, Malabar black pepper, or Anand dairy.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-forest-950 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-forest-700" /> Eco-Conscious Fleet
            </h4>
            <p className="text-slate-500 leading-relaxed">
              Our delivery fleet transitions progressively to electric two-wheelers, minimizing urban carbon emissions with every grocery run.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-forest-950 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-forest-700" /> Community Nourishment
            </h4>
            <p className="text-slate-500 leading-relaxed">
              Surplus fresh produce is redirected daily to certified local food shelters to combat food waste and uplift families in need.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL ABOUT CTA */}
      <section className="text-center bg-white rounded-3xl border border-sage-200 p-8 sm:p-12 shadow-sm space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Experience the Modern Online Supermarket Today
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Join thousands of happy households that enjoy farm-gate freshness, guaranteed pure groceries, and doorstep delivery within 90 minutes.
        </p>
        <div className="pt-2 flex justify-center gap-4">
          <Link
            to="/category/grocery"
            className="px-6 py-3 bg-forest-800 hover:bg-forest-900 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-2"
          >
            <span>Explore All 7 Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 bg-cream-100 hover:bg-cream-200 text-forest-950 font-bold text-xs rounded-xl border border-sage-300 transition"
          >
            Contact Customer Support
          </Link>
        </div>
      </section>
    </div>
  );
};
