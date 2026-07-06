"use client";

import React, { useState } from 'react';
import { Mail, CheckCircle2, MessageCircle, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WHATSAPP_GROUP = 'https://chat.whatsapp.com/GtrtNWgt64IE6OHzO1eB58?s=cl&p=a&mlu=2';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === '') return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="bg-charcoal silk-texture relative overflow-hidden py-24 lg:py-[100px]">
      {/* Gold glow blobs */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-primary-accent/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-silk-red/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="max-w-[720px] mx-auto text-center">

          {/* Header */}
          <div className="flex flex-col items-center space-y-5 mb-10">
            <span className="label-sm text-primary-accent tracking-[0.28em]">ATELIER COMMUNIQUÉ</span>
            <h2 className="headline-lg text-white font-semibold">
              Join the <span className="text-primary-accent">Agaram Guild</span>
            </h2>
            <div className="gold-divider w-28" />
            <p className="font-sans text-white/55 text-sm font-light leading-relaxed max-w-[480px]">
              Subscribe for exclusive access to new seasonal collections, weaver guild stories, and private showroom invitations.
            </p>
          </div>

          {/* Email Form */}
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-[520px] mx-auto mb-8"
              >
                <div className="relative flex-grow">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 stroke-[1.5]" />
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/8 border border-white/15 text-white text-sm font-sans pl-11 pr-4 py-3.5 rounded-xl focus:outline-none focus:border-primary-accent placeholder-white/30 transition-colors duration-300"
                  />
                </div>
                <button
                  type="submit"
                  className="group relative overflow-hidden bg-primary-accent hover:bg-primary-accent/85 text-white px-8 py-3.5 rounded-xl font-sans font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-primary-accent/20 shrink-0"
                >
                  <span className="relative z-10">SUBSCRIBE</span>
                  <span className="absolute inset-0 silk-shimmer opacity-0 group-hover:opacity-100" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center space-y-3 py-6 mb-8"
              >
                <CheckCircle2 className="w-12 h-12 text-primary-accent stroke-[1.5]" />
                <h3 className="font-display text-lg font-semibold text-white">You have been registered</h3>
                <p className="font-sans text-xs text-white/45 font-light">Welcome to the Agaram Guild. Check your inbox for confirmation.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Divider */}
          <div className="flex items-center gap-4 max-w-[360px] mx-auto mb-8">
            <div className="flex-1 h-px bg-white/10" />
            <span className="font-sans text-xs text-white/30 tracking-widest">OR</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* WhatsApp CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`https://wa.me/919080205899?text=${encodeURIComponent('Hello Agaram Silks! I would like to know more about your saree collection.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1fbc5a] text-white font-sans font-bold text-sm px-6 py-3.5 rounded-xl transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-green-900/25"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
            <a
              href={WHATSAPP_GROUP}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-white/8 hover:bg-white/15 text-white border border-white/15 font-sans font-semibold text-sm px-6 py-3.5 rounded-xl transition-all duration-300 hover:scale-[1.02]"
            >
              <Users className="w-5 h-5 text-primary-accent" />
              Join Our WhatsApp Group
            </a>
          </div>

          <p className="font-sans text-[11px] text-white/25 font-light mt-8">
            By joining, you agree to our privacy standards. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};
export default Newsletter;
