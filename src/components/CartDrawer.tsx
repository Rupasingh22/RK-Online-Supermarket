import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    removeFromCart,
    updateQuantity,
    cartCount,
    cartSubtotal,
    cartSavings,
    clearCart
  } = useShop();

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [address, setAddress] = useState({ name: 'Rupashree K.', phone: '+91 98765 43210', street: 'Flat 402, Green Valley Apartments', city: 'City Centre', pincode: '560001' });

  if (!isCartDrawerOpen) return null;

  const deliveryFee = cartSubtotal > 499 ? 0 : 40;
  const grandTotal = cartSubtotal + deliveryFee;

  const handlePlaceDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('success');
    clearCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => {
          setIsCartDrawerOpen(false);
          setCheckoutStep('cart');
        }}
        className="absolute inset-0 bg-forest-950/60 backdrop-blur-sm transition-opacity"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-5 py-4 bg-forest-950 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-leaf-400" />
              <h2 className="text-base font-bold">
                {checkoutStep === 'cart' && `Shopping Basket (${cartCount})`}
                {checkoutStep === 'checkout' && 'Express Delivery Checkout'}
                {checkoutStep === 'success' && 'Order Confirmed!'}
              </h2>
            </div>
            <button
              onClick={() => {
                setIsCartDrawerOpen(false);
                setCheckoutStep('cart');
              }}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-forest-900 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5">
            {checkoutStep === 'cart' && (
              <>
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6">
                    <div className="w-20 h-20 rounded-full bg-cream-100 flex items-center justify-center text-forest-700 mb-4">
                      <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
                    </div>
                    <h3 className="text-base font-bold text-slate-800 mb-1">Your cart is empty</h3>
                    <p className="text-xs text-slate-500 max-w-xs mb-6">
                      Explore fresh fruits, vegetables, daily essentials and snacks from our 7,000+ item catalogue.
                    </p>
                    <button
                      onClick={() => setIsCartDrawerOpen(false)}
                      className="px-6 py-2.5 bg-forest-800 hover:bg-forest-900 text-white text-xs font-bold rounded-xl transition"
                    >
                      Start Shopping Now
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Free Delivery Bar */}
                    <div className="p-3 bg-forest-50 border border-forest-100 rounded-xl text-xs">
                      {cartSubtotal >= 499 ? (
                        <p className="font-bold text-forest-800 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-forest-600" />
                          Congratulations! You have unlocked FREE Express Delivery.
                        </p>
                      ) : (
                        <p className="text-slate-600">
                          Add <span className="font-bold text-citrus-600">₹{499 - cartSubtotal}</span> more for <span className="font-bold text-forest-800">FREE delivery</span>!
                        </p>
                      )}
                    </div>

                    {/* Cart Items List */}
                    <div className="divide-y divide-slate-100 space-y-3">
                      {cart.map((item) => (
                        <div key={item.product.id} className="pt-3 first:pt-0 flex gap-3">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 rounded-xl object-cover border border-slate-100 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-slate-800 line-clamp-1">
                              {item.product.name}
                            </h4>
                            <p className="text-[11px] text-slate-500 mb-2">
                              {item.product.unit} • ₹{item.product.discountedPrice} each
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                                <button
                                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                  className="p-1 hover:bg-slate-200 text-slate-600 transition"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2 text-xs font-bold text-slate-800">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                  className="p-1 hover:bg-slate-200 text-slate-600 transition"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <span className="text-xs font-bold text-slate-900">
                                ₹{item.product.discountedPrice * item.quantity}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-slate-400 hover:text-rose-500 p-1 self-start transition"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Step 2: Checkout Form */}
            {checkoutStep === 'checkout' && (
              <form onSubmit={handlePlaceDemoOrder} className="space-y-4">
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 leading-relaxed">
                  <strong>Demo Checkout Notice:</strong> This is a frontend simulation. No actual payment will be charged.
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Delivery Address
                  </h4>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={address.name}
                      onChange={(e) => setAddress({ ...address, name: e.target.value })}
                      className="w-full text-xs p-2 rounded-lg border border-slate-200 focus:border-forest-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-700 block mb-1">Contact Phone</label>
                    <input
                      type="tel"
                      required
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                      className="w-full text-xs p-2 rounded-lg border border-slate-200 focus:border-forest-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-700 block mb-1">House / Apartment / Street</label>
                    <input
                      type="text"
                      required
                      value={address.street}
                      onChange={(e) => setAddress({ ...address, street: e.target.value })}
                      className="w-full text-xs p-2 rounded-lg border border-slate-200 focus:border-forest-600 outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-700 block mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={address.city}
                        onChange={(e) => setAddress({ ...address, city: e.target.value })}
                        className="w-full text-xs p-2 rounded-lg border border-slate-200 focus:border-forest-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-700 block mb-1">Pincode</label>
                      <input
                        type="text"
                        required
                        value={address.pincode}
                        onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                        className="w-full text-xs p-2 rounded-lg border border-slate-200 focus:border-forest-600 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Payment Method (Demo)
                  </h4>
                  <div className="p-3 border border-forest-600 bg-forest-50/50 rounded-xl flex items-center justify-between text-xs">
                    <span className="font-bold text-forest-900">Cash / UPI on Delivery</span>
                    <span className="text-[10px] bg-forest-200 text-forest-900 px-2 py-0.5 rounded font-bold">Pre-Selected</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-citrus-500 hover:bg-citrus-600 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2"
                >
                  Confirm & Place Demo Order (₹{grandTotal})
                </button>
              </form>
            )}

            {/* Step 3: Success Screen */}
            {checkoutStep === 'success' && (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">Order Placed Successfully!</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Thank you, <strong>{address.name}</strong>. Your order has been scheduled for delivery to <strong>{address.street}, {address.city}</strong> within 90 minutes.
                </p>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-left text-xs w-full space-y-1">
                  <p className="text-slate-500">Order Reference: <strong className="text-slate-800">#RK-{Math.floor(100000 + Math.random() * 900000)}</strong></p>
                  <p className="text-slate-500">Delivery Slot: <strong className="text-forest-700">Today, within 90 mins</strong></p>
                  <p className="text-slate-500">Payment: <strong className="text-slate-800">Cash / UPI at Doorstep</strong></p>
                </div>
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    setCheckoutStep('cart');
                  }}
                  className="px-6 py-2.5 bg-forest-800 hover:bg-forest-900 text-white text-xs font-bold rounded-xl transition"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>

          {/* Footer Area with Price Breakup */}
          {cart.length > 0 && checkoutStep === 'cart' && (
            <div className="p-5 border-t border-slate-100 bg-cream-50 space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Cart Items Subtotal</span>
                  <span>₹{cartSubtotal}</span>
                </div>
                {cartSavings > 0 && (
                  <div className="flex justify-between text-citrus-600 font-bold">
                    <span>Total Discount Savings</span>
                    <span>-₹{cartSavings}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? <strong className="text-forest-700">FREE</strong> : `₹${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                  <span>Grand Total</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>

              <button
                onClick={() => setCheckoutStep('checkout')}
                className="w-full py-3 bg-citrus-500 hover:bg-citrus-600 active:scale-98 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
