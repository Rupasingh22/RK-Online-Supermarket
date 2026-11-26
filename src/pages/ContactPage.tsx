import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ShieldCheck,
  Headphones
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Order Enquiry',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', phone: '', subject: 'Order Enquiry', message: '' });
      }, 5000);
    }
  };

  const faqs = [
    {
      q: "How does the 90-minute delivery guarantee work?",
      a: "Our orders are mapped directly to your nearest regional cold hub. Our automated picker system aggregates the items within 15 minutes, after which our dispatch team delivers within the scheduled 90-minute urban window."
    },
    {
      q: "What is your return policy for fresh fruits and vegetables?",
      a: "We follow a 100% No-Questions-Asked doorstep return policy. You can inspect your fruit and vegetable baskets upon arrival and hand back any item directly to the delivery associate for an immediate instant refund."
    },
    {
      q: "Are the packaged groceries and FMCG goods 100% authentic?",
      a: "Yes. RK Online Supermarket procures all items directly from verified brand manufacturers and certified millers with zero third-party intermediaries, ensuring 100% genuine batch certifications and uncompromised quality."
    },
    {
      q: "What are the delivery charges and minimum order values?",
      a: "Delivery is completely FREE on all orders of ₹499 and above. For orders under ₹499, a nominal standard fulfillment fee of ₹40 is applied."
    },
    {
      q: "Can businesses and restaurants place bulk grocery orders?",
      a: "Yes! Our Institutional Supply Division provides tailored pricing, GST invoices, and bulk scheduling for caterers, cafes, hotels, and offices."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* SECTION 1: CONTACT HERO */}
      <section className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-citrus-600 bg-cream-100 px-3 py-1 rounded-full border border-sage-200">
          Customer Care & Assistance
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          We're Here to Help You Every Step of the Way
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Have an enquiry about an order, delivery timing, or seeking custom bulk institutional procurement? Connect with our dedicated support team 7 days a week.
        </p>
      </section>

      {/* SECTION 2: CONTACT INFORMATION CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-sage-200 p-6 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-forest-50 text-forest-800 flex items-center justify-center shrink-0">
            <Phone className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">Phone Support</h4>
            <p className="text-xs text-slate-500 mb-2">Toll-Free (Daily 7:00 AM - 10:00 PM)</p>
            <p className="text-xs text-slate-600">+91 9153832633</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-sage-200 p-6 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-leaf-50 text-leaf-600 flex items-center justify-center shrink-0">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">Email Care</h4>
            <p className="text-xs text-slate-500 mb-2">Typically answered within 2 hours</p>
            <p className="text-xs font-bold text-forest-800">care@rkonlinesupermarket.com</p>
            <p className="text-xs text-slate-600">orders@rkonlinesupermarket.com</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-sage-200 p-6 shadow-sm flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">Central Distribution Hub</h4>
            <p className="text-xs text-slate-500 mb-2">Main Corporate & Cold Storage Facility</p>
            <p className="text-xs font-semibold text-slate-700">RK Central Market Tower, Express Way Hub, Sector 18 (India)</p>
          </div>
        </div>
      </section>

      {/* SECTION 3 & 4: CONTACT FORM & CUSTOMER SUPPORT DESK */}
      <section className="bg-white rounded-3xl border border-sage-200 p-8 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Form */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Send Us a Direct Message
            </h2>
            <p className="text-xs text-slate-500">
              Fill out the form below and an RK Supermarket customer relationship specialist will follow up shortly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rupa Singh"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-forest-700 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. rupasingh10456@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-forest-700 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Contact Phone</label>
                <input
                  type="tel"
                  placeholder="e.g. +91 9153832633"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-forest-700 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Enquiry Type</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-forest-700 outline-none bg-white"
                >
                  <option value="Order Enquiry">Order Status & Delivery</option>
                  <option value="Quality Concern">Product Quality & Freshness</option>
                  <option value="Bulk Purchase">Bulk B2B / Society Orders</option>
                  <option value="Supplier Application">Farmer / Supplier Onboarding</option>
                  <option value="Other">General Feedback</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Message Details *</label>
              <textarea
                required
                rows={4}
                placeholder="Please describe how we can assist you..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-forest-700 outline-none"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-forest-800 hover:bg-forest-900 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-2"
            >
              <span>Submit Message</span>
              <Send className="w-3.5 h-3.5" />
            </button>

            {isSubmitted && (
              <div className="p-3 bg-forest-50 border border-forest-200 rounded-xl text-xs text-forest-900 font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest-700" />
                <span>Thank you! Your message has been received. Ticket #RK-SUP-{Math.floor(1000 + Math.random() * 9000)} created.</span>
              </div>
            )}
          </form>
        </div>

        {/* Right: Customer Support & Live Assistance */}
        <div className="lg:col-span-5 bg-cream-50 rounded-2xl p-6 border border-sage-200 space-y-4">
          <h3 className="text-lg font-bold text-slate-900">
            Dedicated Customer Support Standards
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            At RK Supermarket, we believe great food should come with exceptional service. Our support team is empowered to resolve doorstep questions instantly.
          </p>

          <div className="space-y-3 pt-2 text-xs">
            <div className="p-3 bg-white rounded-xl border border-slate-100 flex items-center gap-3">
              <Headphones className="w-5 h-5 text-forest-700 shrink-0" />
              <div>
                <p className="font-bold text-slate-800">Zero Bot Menus</p>
                <p className="text-[11px] text-slate-500">Reach a real human agent in under 45 seconds.</p>
              </div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-100 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-forest-700 shrink-0" />
              <div>
                <p className="font-bold text-slate-800">Instant Refund Credit</p>
                <p className="text-[11px] text-slate-500">Refunds are credited immediately back to your original mode.</p>
              </div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-100 flex items-center gap-3">
              <Clock className="w-5 h-5 text-forest-700 shrink-0" />
              <div>
                <p className="font-bold text-slate-800">Operational Hours</p>
                <p className="text-[11px] text-slate-500">Open 7 days a week from 7:00 AM to 10:00 PM.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 & 6: EMAIL & PHONE DEDICATED SUPPORT SLICES */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-forest-950 text-white rounded-3xl space-y-2">
          <h3 className="text-xl font-bold">Email Support for Order Tracking</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            For invoicing queries, corporate GST billing copies, or formal supplier proposals, please email <strong>care@rkonlinesupermarket.com</strong>. All communications are logged and addressed under SLA.
          </p>
        </div>

        <div className="p-6 bg-gradient-to-br from-cream-100 to-amber-100/70 border border-sage-200 text-slate-900 rounded-3xl space-y-2">
          <h3 className="text-xl font-bold">Live Phone Support</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Need urgent assistance while the delivery rider is at your gate? Dial <strong>1800-RK-SUPER</strong> (Toll-Free) for immediate live order rerouting or item adjustment.
          </p>
        </div>
      </section>

      {/* SECTION 7: FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white rounded-3xl border border-sage-200 p-8 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-slate-500">
            Answers to common questions regarding delivery timing, quality guarantees, and order cancellations.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {faqs.map((faq, index) => (
            <div key={index} className="py-3">
              <button
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                className="w-full flex items-center justify-between text-left font-bold text-xs sm:text-sm text-slate-900 hover:text-forest-800 transition py-1"
              >
                <span>{faq.q}</span>
                {activeFaq === index ? (
                  <ChevronUp className="w-4 h-4 text-forest-800 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>
              {activeFaq === index && (
                <p className="text-xs text-slate-600 leading-relaxed pt-2 pr-4">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 8 & 9: SHOPPING ASSISTANCE & BUSINESS ENQUIRY */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-cream-100/70 rounded-3xl border border-sage-200 p-6 space-y-2">
          <h3 className="text-lg font-bold text-slate-900">Shopping & Cart Assistance</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Need help selecting low-glycemic millets, organic cold-pressed oils, or lactose-free dairy alternatives? Our nutrition-certified shopping concierges can guide your cart selection.
          </p>
        </div>

        <div className="bg-cream-100/70 rounded-3xl border border-sage-200 p-6 space-y-2">
          <h3 className="text-lg font-bold text-slate-900">Institutional & Bulk Business Orders</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            We partner with restaurants, corporate cafeterias, and residential housing societies for weekly scheduled bulk deliveries of vegetables, dairy, and rice with specialized commercial pricing.
          </p>
        </div>
      </section>

      {/* SECTION 10: FINAL CONTACT CTA */}
      <section className="text-center bg-forest-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-3">
        <h2 className="text-2xl sm:text-3xl font-extrabold">Ready to Taste the RK Freshness?</h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
          Start building your grocery basket with fresh fruits, farm vegetables, and premium daily essentials.
        </p>
        <div className="pt-2">
          <a
            href="/"
            className="inline-block px-6 py-3 bg-citrus-500 hover:bg-citrus-600 text-white font-bold text-xs rounded-xl shadow transition"
          >
            Start Shopping Now
          </a>
        </div>
      </section>
    </div>
  );
};
