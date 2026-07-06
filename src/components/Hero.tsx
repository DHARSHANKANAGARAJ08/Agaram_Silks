"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MessageCircle, Sparkles, ArrowRight, Phone, ShieldCheck, Truck, Star } from 'lucide-react';

const trustItems = [
  "✦ 100% PURE SILK CERTIFIED",
  "✦ FREE EXPRESS DELIVERY",
  "✦ HANDWOVEN IN KANCHIPURAM",
  "✦ DIRECT WHATSAPP ORDERING",
  "✦ 35+ MASTER WEAVER FAMILIES",
  "✦ GOLD ZARI GUARANTEE",
];

function Sparkle({ style }: { style: React.CSSProperties }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={style}
      animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], rotate: [0, 180, 360] }}
      transition={{ duration: 2.5 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 3 }}
    >
      <Sparkles className="w-4 h-4 text-primary-accent/70" />
    </motion.div>
  );
}

export const Hero: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const sparklePositions = [
    { top: '15%', left: '8%' },
    { top: '25%', right: '10%' },
    { top: '60%', left: '5%' },
    { top: '70%', right: '15%' },
    { top: '40%', left: '55%' },
    { top: '20%', left: '38%' },
    { top: '80%', left: '30%' },
    { top: '50%', right: '5%' },
  ];

  return (
    <section className="relative w-full min-h-[100vh] flex flex-col items-center justify-center overflow-hidden bg-charcoal">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.55 }}
        transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1920&auto=format&fit=crop')` }}
      />

      {/* Multi-layer gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
      {/* Silk crimson vignette */}
      <div className="absolute inset-0 bg-radial-gradient" style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(139,21,56,0.08) 0%, transparent 60%)' }} />

      {/* Floating Gold Accent Line */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 1.2, duration: 1.2, ease: "easeOut" }}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-48 bg-gradient-to-b from-transparent via-primary-accent to-transparent origin-top"
      />

      {/* Animated Sparkles */}
      {mounted && sparklePositions.map((pos, i) => (
        <Sparkle key={i} style={pos} />
      ))}

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-20 w-full text-white py-24">
        <div className="max-w-[760px] flex flex-col space-y-8">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-px bg-primary-accent" />
            <span className="font-sans text-primary-accent text-[11px] tracking-[0.38em] font-semibold uppercase">
              Agaram Silks &amp; Sarees — Est. Kanchipuram
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[3rem] md:text-[4.2rem] lg:text-[5.2rem] text-white leading-[1.04] font-semibold"
          >
            Pure Silk Sarees,<br />
            <span className="text-primary-accent">Woven with Gold.</span>
          </motion.h1>

          {/* Gold decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.9, duration: 0.9, ease: "easeOut" }}
            className="gold-divider w-32 origin-left"
          />

          {/* Sub-text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.9 }}
            className="font-sans text-white/70 text-base lg:text-lg font-light leading-relaxed max-w-[560px]"
          >
            Handwoven bridal &amp; heritage Kanchipuram silks crafted by master weavers.
            Order directly via <span className="text-green-400 font-medium">WhatsApp</span> — personal, fast &amp; trusted.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 pt-2"
          >
            {/* PRIMARY: WhatsApp */}
            <Link
              href="/order"
              className="group relative flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1fbc5a] text-white font-sans text-sm tracking-[0.08em] font-bold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg shadow-green-900/40 hover:shadow-green-900/60 hover:scale-[1.04] overflow-hidden pulse-glow"
            >
              <span className="absolute inset-0 silk-shimmer opacity-0 group-hover:opacity-100" />
              <MessageCircle className="w-5 h-5 fill-white/30 stroke-white" />
              ORDER ON WHATSAPP
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>

            {/* SECONDARY: Bridal Collection */}
            <Link
              href="/best-sellers"
              className="group relative flex items-center justify-center gap-3 border-2 border-primary-accent/80 hover:border-primary-accent hover:bg-primary-accent/15 text-primary-accent font-sans text-sm tracking-[0.08em] font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-[1.03] overflow-hidden"
            >
              <span className="absolute inset-0 silk-shimmer opacity-0 group-hover:opacity-100" />
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
              VIEW BRIDAL COLLECTION
            </Link>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="flex flex-wrap items-center gap-5 pt-2"
          >
            {[
              { icon: Phone, text: '+91 90802 05899' },
              { icon: ShieldCheck, text: '100% Silk Mark' },
              { icon: Truck, text: 'Free Delivery' },
              { icon: Star, text: '5★ Rated' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5 text-white/50 text-xs font-sans">
                <Icon className="w-3.5 h-3.5 text-primary-accent" />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Gold Bar */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.6, duration: 1.4, ease: "easeOut" }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary-accent/0 via-primary-accent to-primary-accent/0 origin-left"
      />

      {/* Marquee Trust Strip */}
      <div className="absolute bottom-6 left-0 right-0 overflow-hidden z-10">
        <div className="marquee-track opacity-30">
          {[...trustItems, ...trustItems].map((item, i) => (
            <span key={i} className="inline-block font-sans text-[10px] tracking-[0.28em] text-white/70 px-10">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Hero;
