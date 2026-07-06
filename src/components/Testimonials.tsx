"use client";

import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const reviews = [
  {
    name: "Meenakshi Raghavan",
    role: "Heritage Saree Collector",
    saree: "Vaikundam Temple Border",
    rating: 5,
    content: "The thickness of the silk and the purity of the silver zari are immediately noticeable. It drapes beautifully — that heavy, luxurious weight only genuine handloom Kanchipuram sarees possess. Truly a masterpiece.",
    date: "May 2026",
    initials: "MR",
    color: "bg-primary-accent"
  },
  {
    name: "Dr. Anjali Dev",
    role: "Bridal Client",
    saree: "Swarna Mayil Kanchipuram",
    rating: 5,
    content: "I wore the Swarna Mayil for my wedding and received endless compliments. The peacock motifs are incredibly detailed. Ordering was seamless and the protective cedar box packaging felt extremely luxurious.",
    date: "June 2026",
    initials: "AD",
    color: "bg-silk-red"
  },
  {
    name: "Priya Sridhar",
    role: "Festive Edit Buyer",
    saree: "Aradhana Pastel Rose",
    rating: 5,
    content: "Agaram's Designer Silks blend traditional craft with very modern color palettes. The dusty rose contrasted with aubergine is absolutely stunning. I'm delighted to support their master weavers' guild.",
    date: "April 2026",
    initials: "PS",
    color: "bg-charcoal"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 lg:py-[130px] bg-cream overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-5">
          <span className="label-sm text-primary-accent tracking-[0.28em]">CLIENT JOURNAL</span>
          <h2 className="headline-lg text-charcoal font-semibold">Voices of Heritage</h2>
          <div className="gold-divider w-24" />
          <p className="font-sans text-charcoal/50 text-sm font-light max-w-[500px] leading-relaxed">
            Read stories and reviews from the discerning collectors and brides who choose Agaram.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className={`relative flex flex-col justify-between rounded-2xl p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                index === 1
                  ? 'bg-charcoal text-white border border-primary-accent/20'
                  : 'bg-white border border-charcoal/6'
              }`}
            >
              {/* Quote decoration */}
              <Quote
                className={`absolute top-5 right-5 w-10 h-10 rotate-180 pointer-events-none ${
                  index === 1 ? 'text-primary-accent/15' : 'text-charcoal/5'
                }`}
              />

              <div className="space-y-5">
                {/* Stars with glow */}
                <div className="flex space-x-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-primary-accent text-primary-accent drop-shadow-sm"
                      style={{ filter: 'drop-shadow(0 0 3px rgba(184,134,11,0.5))' }}
                    />
                  ))}
                </div>

                <p className={`font-sans text-sm leading-relaxed font-light italic ${
                  index === 1 ? 'text-white/75' : 'text-charcoal/70'
                }`}>
                  "{rev.content}"
                </p>
              </div>

              {/* Author */}
              <div className={`mt-8 pt-5 border-t flex items-center gap-4 ${
                index === 1 ? 'border-white/10' : 'border-charcoal/6'
              }`}>
                <div className={`w-10 h-10 rounded-full ${rev.color} flex items-center justify-center text-white font-sans text-xs font-bold shrink-0`}>
                  {rev.initials}
                </div>
                <div className="flex flex-col space-y-0.5">
                  <span className={`font-display text-base font-semibold ${index === 1 ? 'text-white' : 'text-charcoal'}`}>
                    {rev.name}
                  </span>
                  <div className="flex items-center gap-2 text-xs font-sans">
                    <span className={index === 1 ? 'text-white/45' : 'text-charcoal/45'}>{rev.role}</span>
                    <span className="text-primary-accent font-semibold">· {rev.saree}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
export default Testimonials;
