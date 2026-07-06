"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Gem } from 'lucide-react';

export const HeritageStory: React.FC = () => {
  return (
    <section id="legacy" className="bg-charcoal silk-texture relative overflow-hidden py-24 lg:py-[130px]">
      {/* Background glow blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-silk-red/4 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

        {/* Left: Image */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="lg:col-span-5 relative"
        >
          {/* Gold border frame */}
          <div className="absolute -inset-3 border border-primary-accent/25 rounded-2xl pointer-events-none" />
          <div className="absolute -inset-6 border border-primary-accent/10 rounded-3xl pointer-events-none" />

          <div className="aspect-[4/5] relative overflow-hidden bg-charcoal rounded-xl shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop"
              alt="Traditional South Indian gold zari weaving craftsmanship"
              className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Floating Gold Zari card */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -right-4 sm:-right-8 bg-charcoal border border-primary-accent/30 p-5 rounded-xl shadow-xl max-w-[190px] backdrop-blur-sm"
          >
            <Gem className="w-6 h-6 text-primary-accent mb-2" />
            <h5 className="font-display text-sm font-semibold text-white tracking-wide mb-1">
              Pure Gold Zari
            </h5>
            <p className="font-sans text-[11px] text-white/50 leading-relaxed font-light">
              24k gold-plated silver zari in every bridal border.
            </p>
          </motion.div>
        </motion.div>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.2 }}
          className="lg:col-span-7 flex flex-col space-y-7"
        >
          <span className="label-sm text-primary-accent tracking-[0.28em]">
            THE HOUSE OF AGARAM
          </span>

          <h2 className="headline-lg text-white font-semibold leading-tight">
            Weaving Legacy Across <br className="hidden md:inline" />
            <span className="text-primary-accent">Generations of Craft</span>
          </h2>

          <div className="gold-divider w-24" />

          <p className="font-sans text-white/65 text-base leading-relaxed font-light">
            Founded in the historic temple town of Kanchipuram, Agaram Silks stands as a testament to the preservation of classical South Indian weaving. For decades, our guild has collaborated with master craftsmen, nurturing custom double-warp looms that create silks of unparalleled strength, texture, and drapery.
          </p>

          <p className="font-sans text-white/65 text-base leading-relaxed font-light">
            Each saree is not merely a garment, but woven poetry — combining pure mulberry silk with threads dipped in liquefied silver and gold. Our weavers spend weeks handcrafting individual patterns representing peacocks, temple towers, and floral creepers.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-white/8">
            {[
              { val: '100%', label: 'Mulberry Silk' },
              { val: '35+', label: 'Weaver Families' },
              { val: '240h', label: 'Max Weave Time' },
              { val: '1200+', label: 'Happy Brides' },
            ].map(({ val, label }) => (
              <div key={label} className="flex flex-col space-y-1">
                <span className="font-display text-2xl lg:text-3xl text-primary-accent font-bold">{val}</span>
                <p className="font-sans text-[10px] text-white/40 uppercase tracking-wider font-medium">{label}</p>
              </div>
            ))}
          </div>

          <Link
            href="/legacy"
            className="inline-flex items-center gap-2 text-primary-accent hover:gap-4 font-sans text-sm font-semibold tracking-wider transition-all duration-300 border-b border-primary-accent/30 pb-0.5 w-fit hover:border-primary-accent"
          >
            Read Our Full Story <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};
export default HeritageStory;
