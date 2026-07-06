"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import WishlistDrawer from '@/components/WishlistDrawer';
import { useShop } from '@/context/ShopContext';
import { products } from '@/data/products';
import { Search, Compass, ShoppingBag, Heart, CheckCircle2, Truck, HelpCircle, Phone, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import '@/app/globals.css';

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  customerName: string;
  whatsapp: string;
  email: string;
  items: OrderItem[];
  total: number;
  status: 'Pending' | 'Weaving' | 'Shipped' | 'Completed';
  date: string;
}

export default function CustomerDashboard() {
  const { wishlist, cart } = useShop();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const fetchOrders = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!phoneNumber) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/admin/orders?whatsapp=${encodeURIComponent(phoneNumber)}`);
      const data = await res.json();
      setOrders(data);
      setSearched(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusStep = (status: Order['status']) => {
    switch (status) {
      case 'Pending': return 1;
      case 'Weaving': return 2;
      case 'Shipped': return 3;
      case 'Completed': return 4;
      default: return 1;
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream text-charcoal">
      <Navbar />

      <main className="flex-grow py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-4">
            <span className="font-sans text-primary-accent text-xs tracking-[0.25em] font-semibold uppercase block">
              PATRON ASSISTANCE
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-semibold text-charcoal leading-tight">
              Customer Atelier Portal
            </h1>
            <div className="gold-divider w-24 mx-auto" />
            <p className="font-sans text-charcoal/50 text-sm max-w-[500px] mx-auto leading-relaxed">
              Track your custom handwoven sarees order status and view your curated collection bag.
            </p>
          </div>

          {/* Core Grid: Left Search + Tracking, Right Cart & Wishlist Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Left Track Column */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Phone search component */}
              <div className="bg-white border border-charcoal/8 rounded-2xl p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-charcoal mb-3">
                  Track Your Custom Orders
                </h3>
                <p className="font-sans text-xs text-charcoal/50 leading-relaxed mb-6 font-light">
                  Input the WhatsApp phone number used during checkout to retrieve your heirloom weaving status.
                </p>

                <form onSubmit={fetchOrders} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-grow">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. +91 90802 05899"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full bg-cream/30 border border-charcoal/10 rounded-xl pl-11 pr-4 py-3 font-sans text-sm text-charcoal focus:outline-none focus:border-primary-accent"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-charcoal hover:bg-primary-accent text-white font-sans font-semibold text-xs tracking-wider uppercase px-8 py-3.5 rounded-xl transition-all duration-350 shrink-0"
                  >
                    Retrieve Records
                  </button>
                </form>
              </div>

              {/* Inquiries / Orders Lists */}
              <div className="space-y-6">
                {loading ? (
                  <div className="flex flex-col items-center py-12 space-y-2">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-t-2 border-b-2 border-primary-accent"></div>
                    <p className="font-sans text-xs text-charcoal/40">Querying loom registers...</p>
                  </div>
                ) : searched && orders.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white border border-charcoal/8 rounded-2xl p-10 text-center space-y-4"
                  >
                    <HelpCircle className="w-12 h-12 text-charcoal/20 mx-auto" />
                    <p className="font-sans text-sm font-semibold text-charcoal/70">No order logs found for this number</p>
                    <p className="font-sans text-xs text-charcoal/45 font-light">Please verify the input phone number matches what was submitted.</p>
                  </motion.div>
                ) : orders.length > 0 ? (
                  <div className="space-y-6">
                    <h3 className="font-display text-lg font-semibold text-charcoal border-b border-charcoal/5 pb-2">
                      Active Loom Status
                    </h3>

                    <AnimatePresence>
                      {orders.map((order) => {
                        const step = getStatusStep(order.status);
                        return (
                          <motion.div
                            key={order.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white border border-charcoal/8 rounded-2xl p-6 shadow-sm space-y-6"
                          >
                            {/* Order head info */}
                            <div className="flex justify-between items-start gap-4 flex-wrap border-b border-charcoal/5 pb-4">
                              <div>
                                <span className="font-sans text-[10px] text-white bg-charcoal px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                                  {order.id}
                                </span>
                                <span className="font-sans text-xs text-charcoal/40 ml-3">
                                  Placed {new Date(order.date).toLocaleDateString()}
                                </span>
                              </div>
                              <div className="text-right">
                                <span className="font-sans text-[11px] text-charcoal/40 font-light block">Amount Est.</span>
                                <span className="font-display text-lg font-bold text-charcoal">{formatPrice(order.total)}</span>
                              </div>
                            </div>

                            {/* Item details */}
                            <div className="space-y-2">
                              <h4 className="font-sans text-xs font-bold text-charcoal/60 uppercase tracking-wider">Ordered Saree(s)</h4>
                              {order.items?.map((item, idx) => (
                                <div key={idx} className="flex justify-between text-xs font-sans text-charcoal/80">
                                  <span>{item.name}</span>
                                  <span className="font-semibold text-charcoal/50">Qty: {item.quantity}</span>
                                </div>
                              ))}
                            </div>

                            {/* Status tracker visual progress bar */}
                            <div className="space-y-4 pt-4 border-t border-charcoal/5">
                              <div className="relative h-2 bg-cream rounded-full overflow-hidden">
                                <div
                                  className="absolute top-0 left-0 h-full bg-primary-accent transition-all duration-700 ease-out"
                                  style={{ width: `${(step / 4) * 100}%` }}
                                />
                              </div>

                              <div className="grid grid-cols-4 text-center font-sans text-[10px] tracking-wide font-semibold text-charcoal/45">
                                <div className={step >= 1 ? 'text-primary-accent font-bold' : ''}>PENDING</div>
                                <div className={step >= 2 ? 'text-primary-accent font-bold' : ''}>WEAVING</div>
                                <div className={step >= 3 ? 'text-primary-accent font-bold' : ''}>SHIPPED</div>
                                <div className={step >= 4 ? 'text-primary-accent font-bold' : ''}>COMPLETED</div>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                ) : null}
              </div>

            </div>

            {/* Right Summary Column */}
            <div className="space-y-8">
              
              {/* Cart Drawer quick summary info */}
              <div className="bg-charcoal text-white rounded-2xl p-6 relative overflow-hidden silk-texture">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary-accent/5 rounded-full blur-2xl" />
                
                <h3 className="font-display text-lg font-semibold text-white mb-1">
                  Atelier Bag Status
                </h3>
                <p className="font-sans text-[11px] text-white/40 mb-6 font-light">Items saved in your dynamic cart</p>

                {cart.length === 0 ? (
                  <div className="py-6 text-center space-y-3">
                    <p className="font-display text-sm text-white/50 italic">Your bag is empty</p>
                    <Link
                      href="/order"
                      className="inline-flex items-center gap-1 font-sans text-xs text-primary-accent hover:underline font-bold"
                    >
                      Browse Sarees <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="max-h-48 overflow-y-auto space-y-3 pr-2">
                      {cart.map(item => (
                        <div key={item.product.id} className="flex justify-between items-center text-xs font-sans">
                          <span className="truncate pr-2">{item.product.name}</span>
                          <span className="font-semibold text-primary-accent shrink-0">x{item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                      <span className="font-sans text-[11px] text-white/45 uppercase font-semibold">Total Estimate</span>
                      <span className="font-sans text-sm font-bold text-primary-accent">
                        {formatPrice(cart.reduce((t, i) => t + (i.product.price * i.quantity), 0))}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Wishlist summary details */}
              <div className="bg-white border border-charcoal/8 rounded-2xl p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-charcoal mb-1">
                  Your Curation List
                </h3>
                <p className="font-sans text-[11px] text-charcoal/45 mb-6 font-light">Handcrafted favorites waitlisted</p>

                {wishlist.length === 0 ? (
                  <p className="font-display text-xs text-charcoal/40 italic py-4 text-center">No favorited items registered</p>
                ) : (
                  <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                    {wishlist.map(id => {
                      const item = products.find(p => p.id === id);
                      if (!item) return null;
                      return (
                        <div key={id} className="flex justify-between items-center text-xs font-sans text-charcoal/80 border-b border-charcoal/5 pb-2">
                          <span className="truncate">{item.name}</span>
                          <span className="font-bold text-charcoal/50 font-sans shrink-0">{formatPrice(item.price)}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>
      </main>

      <Footer />
      <CartDrawer />
      <WishlistDrawer />
    </div>
  );
}
