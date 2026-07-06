"use client";

import React, { useState } from 'react';
import { useShop } from '@/context/ShopContext';
import { X, Trash2, Plus, Minus, ArrowRight, MessageSquare, Mail, User, Phone, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WHATSAPP_NUMBER = '919080205899';

export const CartDrawer: React.FC = () => {
  const { 
    cart, 
    cartOpen, 
    setCartOpen, 
    updateCartQuantity, 
    removeFromCart, 
    cartTotal,
    clearCart 
  } = useShop();

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form'>('cart');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Please fill in your name and WhatsApp number.");
      return;
    }

    setLoading(true);
    const orderItems = cart.map(item => ({
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    }));

    try {
      // 1. Log the order in the Admin Dashboard backend API
      const res = await fetch('/api/admin/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name,
          whatsapp: phone,
          email: email,
          items: orderItems,
          total: cartTotal,
          status: 'Pending'
        })
      });

      if (res.ok) {
        const orderData = await res.json();
        
        // 2. Build the WhatsApp message
        let msg = `Hello Agaram Silks! 🙏\n\nI would like to place an order:\n\n`;
        orderItems.forEach(item => {
          msg += `*${item.name}* x${item.quantity} - ${formatPrice(item.price * item.quantity)}\n`;
        });
        msg += `\n*Total Estimate:* ${formatPrice(cartTotal)}\n`;
        msg += `*Order Code:* ${orderData.id}\n`;
        msg += `*Patron Name:* ${name}\n\nPlease verify availability and confirm. Thank you!`;

        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

        // 3. Clear Cart & redirect to WhatsApp
        clearCart();
        setCheckoutStep('cart');
        setName('');
        setPhone('');
        setEmail('');
        setCartOpen(false);

        // Open WhatsApp in a new window
        window.open(whatsappUrl, '_blank');
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong placing the order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setCartOpen(false);
              setCheckoutStep('cart');
            }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
          />

          {/* Drawer container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-[450px] bg-[#121212] text-white shadow-2xl flex flex-col justify-between border-l border-white/5"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-baseline space-x-2">
                <span className="font-display text-xl tracking-[0.05em] font-semibold text-white">
                  {checkoutStep === 'cart' ? 'Your Atelier Bag' : 'Patron Details'}
                </span>
                {checkoutStep === 'cart' && (
                  <span className="font-sans text-xs text-white/50">
                    ({cart.length} {cart.length === 1 ? 'item' : 'items'})
                  </span>
                )}
              </div>
              <button
                onClick={() => {
                  setCartOpen(false);
                  setCheckoutStep('cart');
                }}
                className="text-white/60 hover:text-white transition-colors p-1"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-6">
              {checkoutStep === 'cart' ? (
                /* STEP 1: View Cart items */
                cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <span className="font-display text-lg text-white/50 italic">
                      Your bag is empty
                    </span>
                    <p className="font-sans text-sm text-white/40 font-light max-w-[250px]">
                      Discover our collection of handcrafted pure silk heirlooms.
                    </p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="mt-2 bg-primary-accent hover:bg-primary-accent/80 text-white px-6 py-2.5 font-sans tracking-wider text-xs font-semibold rounded-xl transition-colors"
                    >
                      CONTINUE BROWSING
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div 
                      key={item.product.id} 
                      className="flex space-x-4 pb-6 border-b border-white/5 items-start"
                    >
                      {/* Product Image */}
                      <div className="w-20 h-24 relative overflow-hidden bg-cream shrink-0 border border-white/10 rounded-xl">
                        <img 
                          src={item.product.images[0]} 
                          alt={item.product.name}
                          className="object-cover w-full h-full"
                        />
                      </div>

                      {/* Product details */}
                      <div className="flex-1 flex flex-col justify-between h-full min-h-[96px]">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-display text-sm font-semibold text-white leading-tight">
                              {item.product.name}
                            </h4>
                            <span className="font-sans text-xs font-bold text-primary-accent">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                          </div>
                          <p className="font-sans text-[10px] text-white/40 mt-1">
                            {item.product.collection}
                          </p>
                        </div>

                        {/* Controls and delete */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center border border-white/10 rounded-lg overflow-hidden bg-white/3">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                              className="p-1.5 text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 font-sans text-xs text-white font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                              className="p-1.5 text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-white/30 hover:text-red-500 transition-colors p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )
              ) : (
                /* STEP 2: Checkout details form */
                <form onSubmit={handleCheckoutSubmit} className="space-y-5 py-2">
                  <div className="flex items-center gap-2 text-primary-accent mb-4">
                    <Sparkles className="w-4 h-4" />
                    <span className="font-sans text-xs tracking-wider font-semibold">FILL IN TO LOG YOUR ORDER</span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-sans font-bold text-white/55 tracking-wider uppercase mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Priyadharshini Rajesh"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white/4 border border-white/8 rounded-xl pl-10 pr-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-primary-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-sans font-bold text-white/55 tracking-wider uppercase mb-1">
                      WhatsApp Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 90802 05899"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white/4 border border-white/8 rounded-xl pl-10 pr-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-primary-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-sans font-bold text-white/55 tracking-wider uppercase mb-1">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        type="email"
                        placeholder="e.g. atelier@agaramsilks.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white/4 border border-white/8 rounded-xl pl-10 pr-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-primary-accent"
                      />
                    </div>
                  </div>

                  <p className="font-sans text-[10px] text-white/40 leading-relaxed pt-2">
                    * Placing this order automatically logs your inquiry into our Atelier Database, allowing you to track it on your customer portal.
                  </p>
                </form>
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-white/2 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-sans text-white/60">Subtotal</span>
                    <span className="font-sans text-white font-medium">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="font-sans text-white/60">Shipping</span>
                    <span className="font-sans text-primary-accent font-semibold">Complimentary Express</span>
                  </div>
                  <div className="w-full h-px bg-white/5 my-2"></div>
                  <div className="flex justify-between text-sm">
                    <span className="font-sans text-white font-semibold">Total Estimate</span>
                    <span className="font-sans text-primary-accent text-base font-bold">{formatPrice(cartTotal)}</span>
                  </div>
                </div>

                <div className="flex flex-col space-y-3">
                  {checkoutStep === 'cart' ? (
                    <button
                      onClick={() => setCheckoutStep('form')}
                      className="w-full bg-primary-accent hover:bg-primary-accent/90 text-white py-3.5 font-sans font-bold tracking-widest text-xs rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-primary-accent/15"
                    >
                      <span>PROCEED TO SECURE CHECKOUT</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setCheckoutStep('cart')}
                        disabled={loading}
                        className="flex-1 border border-white/10 hover:border-white/20 text-white py-3.5 font-sans font-semibold tracking-wider text-xs rounded-xl transition-all"
                      >
                        BACK
                      </button>
                      <button
                        onClick={handleCheckoutSubmit}
                        disabled={loading}
                        className="flex-[2] bg-primary-accent hover:bg-primary-accent/90 text-white py-3.5 font-sans font-bold tracking-widest text-xs rounded-xl transition-all flex items-center justify-center space-x-2 shadow-lg shadow-primary-accent/20"
                      >
                        {loading ? (
                          <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <span>ORDER ON WHATSAPP</span>
                            <MessageSquare className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default CartDrawer;
