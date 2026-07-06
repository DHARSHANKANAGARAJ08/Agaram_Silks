"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, MessageCircle, Instagram, ArrowRight, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ShareItem {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
}

export const InstagramGallery: React.FC = () => {
  const [items, setItems] = useState<ShareItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch('/api/admin/shares');
        if (res.ok) {
          const data = await res.json();
          setItems(data);
        }
      } catch (err) {
        console.error("Failed to load gallery items", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  return (
    <section className="py-20 lg:py-28 bg-[#faf9f6] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 space-y-12">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="font-sans text-primary-accent text-xs tracking-[0.28em] font-semibold uppercase block">
            EDITORIAL JOURNAL
          </span>
          <h2 className="font-display text-3xl lg:text-4xl text-charcoal font-semibold flex items-center gap-2">
            <Instagram className="w-6 h-6 text-primary-accent stroke-[1.5]" />
            <span>Styled by Agaram</span>
          </h2>
          <div className="gold-divider w-20" />
          <p className="font-sans text-charcoal/50 text-sm font-light max-w-[500px]">
            Explore our curated digital looks and styling guides directly from the heritage loom logs.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-xs text-charcoal/70 hover:text-primary-accent tracking-widest font-bold border-b border-charcoal/20 hover:border-primary-accent pb-0.5 transition-all duration-300"
          >
            @AGARAMSILKS_HERITAGE
          </a>
        </div>

        {/* Loading / Grid Presentation */}
        <div className="relative min-h-[250px] flex items-center justify-center">
          {loading ? (
            <div className="flex flex-col items-center space-y-2 py-10">
              <div className="w-6 h-6 border-2 border-t-transparent border-primary-accent rounded-full animate-spin" />
              <span className="font-sans text-xs text-charcoal/45">Assembling atelier catalog...</span>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center font-sans text-xs text-charcoal/40 italic py-10">
              No gallery looks active. Add some in the Admin Dashboard!
            </div>
          ) : (
            /* Responsive masonry-like grid */
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {items.map((item, index) => {
                // Generate realistic mock likes/comments
                const seedLikes = Math.floor((1000 + (index * 243)) % 3000) + 120;
                const seedComments = Math.floor((10 + (index * 13)) % 150) + 5;

                return (
                  <motion.div
                    key={item.id}
                    className="group relative overflow-hidden bg-cream rounded-2xl border border-charcoal/5 aspect-[4/5] shadow-sm hover:shadow-lg transition-all duration-300"
                    whileHover={{ y: -4 }}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Gradient Overlay & Hover Actions */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-5"
                      style={{ background: 'linear-gradient(to top, rgba(17,17,17,0.92) 0%, rgba(17,17,17,0.4) 60%, rgba(17,17,17,0) 100%)' }}
                    >
                      <div className="space-y-3.5">
                        <div className="space-y-1">
                          <h4 className="font-display text-sm font-semibold text-white tracking-wide">
                            {item.title}
                          </h4>
                          <p className="font-sans text-[11px] text-white/60 leading-relaxed font-light line-clamp-2">
                            {item.description}
                          </p>
                        </div>

                        {/* Social Metrics */}
                        <div className="flex items-center gap-4 text-white/80 font-sans text-xs">
                          <div className="flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 fill-white text-white" />
                            <span>{seedLikes}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageCircle className="w-3.5 h-3.5 fill-white text-white" />
                            <span>{seedComments}</span>
                          </div>
                        </div>

                        {/* Order action redirecting directly to custom checkout order details page */}
                        <Link
                          href="/order"
                          className="flex items-center justify-center gap-1.5 w-full bg-primary-accent hover:bg-primary-accent/90 text-white font-sans text-[11px] font-bold tracking-wider uppercase py-2.5 rounded-xl transition-all shadow-md"
                        >
                          <span>Order This Look</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
};
export default InstagramGallery;
