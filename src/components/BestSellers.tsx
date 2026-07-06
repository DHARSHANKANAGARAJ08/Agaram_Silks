"use client";

import React, { useState } from 'react';
import { useShop } from '@/context/ShopContext';
import { products } from '@/data/products';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Star, Zap, Trophy } from 'lucide-react';

const badges: Record<string, { label: string; color: string }> = {
  "swarna-mayil": { label: "BESTSELLER", color: "bg-primary-accent text-white" },
  "vaikundam-temple": { label: "HERITAGE", color: "bg-charcoal text-white" },
  "aradhana-rose": { label: "NEW", color: "bg-silk-red text-white" },
  "kumkum-kanjivaram": { label: "BRIDAL PICK", color: "bg-primary-accent text-white" },
};

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
}

export const BestSellers: React.FC = () => {
  const { toggleWishlist, isWishlisted } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Kanchipuram Silk', 'Bridal Collection', 'Temple Border', 'Designer Silks', 'Festive Collection'];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.collection === selectedCategory);

  return (
    <section id="best-sellers" className="py-24 lg:py-[130px] bg-cream">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">

        {/* Title Block */}
        <div className="flex flex-col items-center text-center mb-14 space-y-5">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-primary-accent" />
            <span className="label-sm text-primary-accent tracking-[0.28em]">OUR MASTERPIECES</span>
            <Trophy className="w-4 h-4 text-primary-accent" />
          </div>
          <h2 className="display-lg text-charcoal font-semibold">The Best Sellers</h2>
          <div className="gold-divider w-28" />
          <p className="font-sans text-charcoal/50 text-sm font-light max-w-[500px] leading-relaxed">
            Sought-after silk sarees chosen by heritage wearers and brides worldwide for their unique weaves.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-[11px] font-sans font-semibold tracking-[0.1em] transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-charcoal text-white shadow-md scale-[1.03]'
                  : 'bg-white text-charcoal/65 border border-charcoal/8 hover:border-charcoal/25 hover:shadow-sm'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {filteredProducts.map((product, index) => {
            const favorited = isWishlisted(product.id);
            const badge = badges[product.id];

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="group relative flex flex-col bg-white border border-charcoal/6 rounded-2xl overflow-hidden gold-glow-hover transition-all duration-300 hover:shadow-xl"
              >
                {/* Image Container */}
                <div className="aspect-[4/5] relative overflow-hidden bg-cream">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Secondary image on hover */}
                  {product.images[1] && (
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out">
                      <img
                        src={product.images[1]}
                        alt={`${product.name} detail`}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  )}

                  {/* Badge */}
                  {badge && (
                    <div className={`absolute top-3 left-3 ${badge.color} font-sans text-[9px] font-bold tracking-[0.15em] px-2.5 py-1 rounded-full`}>
                      {badge.label}
                    </div>
                  )}

                  {/* Wishlist */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-3 right-3 bg-white/85 backdrop-blur-sm p-2 rounded-full border border-charcoal/5 shadow-sm text-charcoal hover:text-silk-red transition-all duration-300 hover:scale-110 focus:outline-none"
                    aria-label="Toggle wishlist"
                  >
                    <Heart
                      className={`w-4 h-4 transition-all duration-300 ${
                        favorited ? 'fill-silk-red text-silk-red' : 'text-charcoal/60'
                      }`}
                    />
                  </button>

                  {/* Rating */}
                  <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 text-white">
                    <Star className="w-3 h-3 fill-primary-accent text-primary-accent" />
                    <span className="font-sans text-[11px] font-semibold">{product.rating}</span>
                    <span className="font-sans text-[10px] text-white/60">({product.reviewsCount})</span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-gradient-to-t from-black/70 to-transparent">
                    <Link
                      href={`/order?productId=${product.id}`}
                      className="block w-full text-center bg-primary-accent hover:bg-primary-accent/90 text-white font-sans text-xs font-bold tracking-[0.1em] uppercase px-4 py-3 rounded-lg transition-colors shadow-md mb-2"
                    >
                      ✦ ORDER THIS SAREE
                    </Link>
                    <a
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Hi, I'm interested in ${product.name}. Image: ${product.images[0]}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center bg-[#25D366] hover:bg-[#1fbc5a] text-white font-sans text-xs font-bold tracking-[0.1em] uppercase px-4 py-2.5 rounded-lg transition-colors shadow-md"
                    >
                      📤 SHARE VIA WHATSAPP
                    </a>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="font-sans text-[10px] text-primary-accent tracking-[0.18em] font-semibold uppercase">
                      {product.collection}
                    </span>
                    <h3 className="font-display text-base font-semibold text-charcoal leading-snug group-hover:text-primary-accent transition-colors duration-300">
                      {product.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-charcoal/6">
                    <div className="flex flex-col">
                      <span className="font-sans text-lg font-bold text-charcoal">
                        {formatPrice(product.price)}
                      </span>
                      <span className="font-sans text-[10px] text-charcoal/35 font-light">incl. taxes</span>
                    </div>
                    <div className="flex items-center gap-1 bg-primary-accent/8 px-2.5 py-1 rounded-full">
                      <Zap className="w-3 h-3 text-primary-accent" />
                      <span className="font-sans text-[10px] text-primary-accent font-semibold">Only 3 left</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center mt-14">
          <Link
            href="/order"
            className="group flex items-center gap-3 bg-charcoal hover:bg-primary-accent text-white font-sans text-sm font-bold tracking-[0.12em] uppercase px-10 py-4 rounded-full transition-all duration-400 shadow-lg hover:shadow-primary-accent/20 hover:scale-[1.03]"
          >
            ✦ EXPLORE ALL SAREES
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
};
export default BestSellers;
