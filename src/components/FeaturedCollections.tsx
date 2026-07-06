"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface CollectionItem {
  title: string;
  count: string;
  image: string;
  description: string;
  href: string;
}

const collectionsList: CollectionItem[] = [
  {
    title: "Kanchipuram Silk",
    count: "24 items",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
    description: "Traditional heavy silk weaves featuring motifs from ancient mythology.",
    href: "/collections"
  },
  {
    title: "Bridal Collection",
    count: "12 items",
    image: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=800&auto=format&fit=crop",
    description: "Opulent wedding masterpieces woven with real gold zari borders.",
    href: "/best-sellers"
  },
  {
    title: "Temple Border Sarees",
    count: "18 items",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop",
    description: "Geometric towers inspired by South Indian temple architecture.",
    href: "/collections"
  },
  {
    title: "Designer Silks",
    count: "15 items",
    image: "https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=800&auto=format&fit=crop",
    description: "Modern color block aesthetics blended with age-old weaves.",
    href: "/collections"
  },
  {
    title: "Festive Collection",
    count: "20 items",
    image: "https://images.unsplash.com/photo-1502264591199-237e1249655f?q=80&w=800&auto=format&fit=crop",
    description: "Lighter weaves featuring checks, stripes, and subtle copper zari.",
    href: "/collections"
  }
];

export const FeaturedCollections: React.FC = () => {
  return (
    <section id="collections" className="py-24 lg:py-[130px] bg-ivory">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="flex flex-col space-y-4">
            <span className="label-sm text-primary-accent tracking-[0.28em]">CURATED EDITORIALS</span>
            <h2 className="headline-lg text-charcoal font-semibold">Featured Collections</h2>
            <div className="gold-divider w-20" />
          </div>
          <div className="flex flex-col space-y-3 max-w-[360px]">
            <p className="font-sans text-charcoal/55 text-sm font-light leading-relaxed">
              Discover Kanchipuram's finest weaves, arranged by occasion and style.
            </p>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-primary-accent hover:gap-3 transition-all duration-300"
            >
              Explore All Collections <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {collectionsList.map((col, index) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col space-y-4"
            >
              <Link href={col.href} className="block">
                {/* Card Image */}
                <div className="aspect-[4/5] overflow-hidden bg-cream rounded-xl relative shadow-sm gold-glow-hover">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="object-cover w-full h-full transform group-hover:scale-108 transition-transform duration-700 ease-out"
                  />

                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                  {/* Item count */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    <span className="font-sans text-[10px] tracking-wider font-semibold text-charcoal">{col.count}</span>
                  </div>

                  {/* Bottom CTA overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <div className="flex items-center justify-center gap-2 bg-primary-accent hover:bg-primary-accent/90 text-white font-sans text-xs font-bold tracking-wider uppercase py-2.5 px-4 rounded-lg transition-colors">
                      SHOP COLLECTION <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex flex-col space-y-1.5 px-1 mt-4">
                  <h3 className="font-display text-base font-semibold text-charcoal group-hover:text-primary-accent transition-colors duration-300">
                    {col.title}
                  </h3>
                  <p className="font-sans text-xs text-charcoal/50 font-light leading-relaxed">
                    {col.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
export default FeaturedCollections;
