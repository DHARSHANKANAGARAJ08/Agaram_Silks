"use client";

import React, { useState, Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import WishlistDrawer from '@/components/WishlistDrawer';
import { products } from '@/data/products';
import { MessageCircle, Phone, Star, CheckCircle, Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const WHATSAPP_NUMBER = '919080205899';
const WHATSAPP_GROUP = 'https://chat.whatsapp.com/GtrtNWgt64IE6OHzO1eB58?s=cl&p=a&mlu=2';

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

function whatsappOrderLink(productName: string, price: number) {
  const msg = encodeURIComponent(
    `Hello Agaram Silks! 🙏\n\nI'm interested in ordering:\n\n*${productName}*\nPrice: ${formatPrice(price)}\n\nPlease share more details and availability.\n\nThank you!`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

// Share a specific product via Web Share API or fallback copy
function shareProduct(product: typeof products[0]) {
  const shareData = {
    title: product.name,
    text: `Check out this gorgeous saree: ${product.name} – ${formatPrice(product.price)}`,
    url: product.images[0],
  };
  if (navigator.share) {
    navigator.share(shareData).catch(() => {});
  } else {
    // Fallback: copy URL to clipboard
    navigator.clipboard.writeText(shareData.url).then(() => {
      alert('Image URL copied to clipboard!');
    });
  }
}

const categories = ['All', 'Bridal Collection', 'Kanchipuram Silk', 'Temple Border', 'Designer Silks', 'Festive Collection'];

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function OrderPageContent() {
  const [selected, setSelected] = useState('All');
  const searchParams = useSearchParams();
  const productId = searchParams?.get('productId');
  const selectedProduct = productId ? products.find(p => p.id === productId) : null;

  const filtered = selectedProduct
    ? [selectedProduct]
    : selected === 'All'
    ? products
    : products.filter(p => p.collection === selected);

  return (
    <div className="flex flex-col min-h-screen bg-[#faf9f6]">
      <Navbar />

      {/* Hero Banner */}
      <div className="relative bg-charcoal overflow-hidden">
        {/* bg texture */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1600&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/70" />

        <div className="relative max-w-[1440px] mx-auto px-6 lg:px-20 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            <div className="flex flex-col space-y-5 max-w-xl">
              <span className="font-sans text-primary-accent text-[11px] tracking-[0.35em] font-semibold uppercase">
                Direct WhatsApp Ordering
              </span>
              <h1 className="font-display text-4xl lg:text-5xl text-white font-semibold leading-tight">
                Order Your<br />
                <span className="text-primary-accent">Dream Saree</span>
              </h1>
              <p className="font-sans text-white/60 text-sm leading-relaxed">
                Browse our collection, pick the saree you love, and tap <strong className="text-green-400">Order on WhatsApp</strong>. We'll personally confirm your order and answer every question.
              </p>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 pt-2">
                {['100% Pure Silk', 'Free Delivery', 'Secure Payment', 'Direct from Weaver'].map(b => (
                  <div key={b} className="flex items-center gap-1.5 text-white/70 text-xs font-sans">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400 shrink-0" />
                    {b}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Box */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm flex flex-col gap-5 min-w-[280px] lg:min-w-[340px]">
              <h3 className="font-display text-white text-lg font-semibold">Contact Us Directly</h3>

              <a
                href={selectedProduct ? whatsappOrderLink(selectedProduct.name, selectedProduct.price) : `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Agaram Silks! I would like to know more about your saree collection.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1fbc5a] text-white font-sans text-sm font-bold px-5 py-3.5 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-green-900/30"
              >
                <MessageCircle className="w-5 h-5" />
                {selectedProduct ? `Order Saree on WhatsApp` : `WhatsApp: +91 90802 05899`}
                <ArrowRight className="w-4 h-4 ml-auto" />
              </a>

              {/* Share details button - only visible if a saree is selected */}
              {selectedProduct && (
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Hi, I'm interested in ordering: *${selectedProduct.name}* (Price: ${formatPrice(selectedProduct.price)}). Image: ${selectedProduct.images[0]}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white/15 hover:bg-white/25 text-white font-sans text-sm font-bold px-5 py-3.5 rounded-xl transition-all duration-300 hover:scale-[1.02] border border-white/20 shadow-md"
                >
                  <Users className="w-5 h-5 text-[#25D366]" />
                  Share Details to Group/Chats
                </a>
              )}

              <a
                href="tel:+919080205899"
                className="flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white font-sans text-sm font-medium px-5 py-3.5 rounded-xl transition-all duration-300 border border-white/10"
              >
                <Phone className="w-4 h-4 text-primary-accent" />
                Call: +91 90802 05899
              </a>

              <a
                href={WHATSAPP_GROUP}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white font-sans text-sm font-medium px-5 py-3.5 rounded-xl transition-all duration-300 border border-white/10"
              >
                <Users className="w-4 h-4 text-primary-accent" />
                Join Our WhatsApp Group
              </a>

              <p className="text-white/40 text-[11px] font-sans">
                📧 agaramsilksandsarees@gmail.com
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How to Order Strip */}
      <div className="bg-primary-accent/10 border-y border-primary-accent/20 py-6">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 text-center">
                  {[{
                    step: '1', text: selectedProduct ? 'View Selected Saree' : 'Browse sarees below'
                  },{
                    step: '2', text: selectedProduct ? 'Order via WhatsApp' : 'Click "Order on WhatsApp"'
                  },{
                    step: '3', text: 'We confirm & arrange delivery'
                  }].map(({ step, text }, i) => (
                    <div key={step} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary-accent text-white font-sans font-bold text-sm flex items-center justify-center shrink-0">
                        {step}
                      </div>
                      <span className="font-sans text-charcoal/80 text-sm">{text}</span>
                      {i < 2 && <ArrowRight className="w-4 h-4 text-primary-accent/40 hidden sm:block" />}
                    </div>
                  ))}
                </div>
        </div>
      </div>

      {/* Products */}
      <main className="flex-grow py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">

          {/* Filter chips */}
          <div className="flex flex-wrap gap-3 mb-10 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelected(cat)}
                className={`px-5 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wider transition-all duration-300 ${
                  selected === cat
                    ? 'bg-charcoal text-white shadow-sm'
                    : 'bg-white text-charcoal/70 border border-charcoal/10 hover:border-charcoal/30'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-charcoal/5 transition-all duration-300"
              >
                {/* Image with hover overlay */}
                <div className="relative aspect-[4/5] overflow-hidden bg-cream group">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Collection tag */}
                  <div className="absolute top-3 left-3 bg-charcoal/80 backdrop-blur-sm text-white text-[10px] font-sans font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full">
                    {product.collection}
                  </div>
                  {/* Rating */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star className="w-3 h-3 fill-primary-accent text-primary-accent" />
                    <span className="font-sans text-[11px] font-bold text-charcoal">{product.rating}</span>
                    <span className="font-sans text-[10px] text-charcoal/50">({product.reviewsCount})</span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link
                      href={selectedProduct ? `/order?productId=${product.id}` : `/order?productId=${product.id}`}
                      className="mb-2 flex items-center gap-2 bg-primary-accent hover:bg-primary-accent/90 text-white font-sans text-sm font-bold px-4 py-2 rounded-lg shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Order
                    </Link>
                    <button
                      onClick={() => shareProduct(product)}
                      className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-sans text-sm font-medium px-4 py-2 rounded-lg shadow-inner"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 12v.01M12 12v.01M20 12v.01M4 6v6a2 2 0 002 2h4v4l5-5h5a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2z" />
                      </svg>
                      Share
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 flex flex-col flex-grow">
                  <h2 className="font-display text-base font-semibold text-charcoal leading-snug mb-1">
                    {product.name}
                  </h2>
                  <p className="font-sans text-xs text-charcoal/50 leading-relaxed mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Details */}
                  <div className="text-[11px] font-sans text-charcoal/40 space-y-0.5 mb-4 flex-grow">
                    <div>Fabric: {product.details.fabric}</div>
                    <div>Zari: {product.details.zariType}</div>
                    <div>Weave Time: {product.details.weavingTime}</div>
                  </div>

                  {/* Price + CTA */}
                  <div className="border-t border-charcoal/5 pt-4 flex flex-col gap-3">
                    <div className="flex items-baseline justify-between">
                      <span className="font-display text-xl font-bold text-charcoal">
                        {formatPrice(product.price)}
                      </span>
                      <span className="font-sans text-[10px] text-charcoal/30 uppercase tracking-wider">incl. taxes</span>
                    </div>

                    <a
                      href={whatsappOrderLink(product.name, product.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fbc5a] text-white font-sans text-xs font-bold tracking-wider uppercase px-4 py-3 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-md shadow-green-900/20"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Order on WhatsApp
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </a>

                    <a
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Hi, I'm interested in ordering: *${product.name}* (Price: ${formatPrice(product.price)}). Image: ${product.images[0]}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-white hover:bg-charcoal/5 text-charcoal border border-charcoal/10 font-sans text-xs font-bold tracking-wider uppercase px-4 py-3 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-sm"
                    >
                      <Users className="w-4 h-4 text-primary-accent" />
                      Share to Group
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* Sticky WhatsApp CTA (mobile) */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello! I want to order a saree from Agaram Silks.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-5 z-50 flex items-center gap-2 bg-[#25D366] text-white font-sans font-bold text-sm px-5 py-3.5 rounded-full shadow-2xl shadow-green-900/40 hover:bg-[#1fbc5a] transition-all duration-300 hover:scale-105 lg:hidden"
      >
        <MessageCircle className="w-5 h-5" />
        Order Now
      </a>

      <Footer />
      <CartDrawer />
      <WishlistDrawer />
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen bg-[#faf9f6]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-accent"></div>
      </div>
    }>
      <OrderPageContent />
    </Suspense>
  );
}
