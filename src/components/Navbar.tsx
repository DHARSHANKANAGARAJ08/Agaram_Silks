"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import { ShoppingBag, Heart, Menu, X, Home, MessageCircle, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'HOME', icon: Home },
  { href: '/collections', label: 'COLLECTIONS' },
  { href: '/legacy', label: 'OUR LEGACY' },
  { href: '/best-sellers', label: 'BEST SELLERS' },
  { href: '/journal', label: 'JOURNAL' },
  { href: '/customer', label: 'TRACK ORDER' },
];

const WHATSAPP_NUMBER = '919080205899';
const WA_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Agaram Silks! I would like to explore your saree collection.')}`;

export const Navbar: React.FC = () => {
  const { cartCount, wishlist, setCartOpen, setWishlistOpen } = useShop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* ── Announcement Bar ── */}
      <AnimatePresence>
        {announcementVisible && (
          <motion.div
            initial={{ height: 36, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-charcoal text-white overflow-hidden relative"
          >
            <div className="overflow-hidden">
              <div className="marquee-track py-2 text-[11px] font-sans font-medium tracking-[0.15em] whitespace-nowrap">
                {[...Array(6)].map((_, i) => (
                  <span key={i} className="inline-flex items-center gap-8 px-8">
                    <span>✦ FREE EXPRESS SHIPPING ACROSS INDIA</span>
                    <span>✦ 100% PURE SILK MARK CERTIFIED</span>
                    <span>✦ ORDER DIRECTLY VIA WHATSAPP</span>
                    <span>✦ HANDWOVEN IN KANCHIPURAM</span>
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => setAnnouncementVisible(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
              aria-label="Close announcement"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Main Header ── */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ${
          scrolled
            ? 'glass-nav py-3 shadow-sm'
            : 'bg-transparent py-5 border-b border-charcoal/5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 flex items-center justify-between gap-4">

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden text-charcoal hover:text-primary-accent transition-colors focus:outline-none"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Left: Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative group label-sm tracking-[0.12em] transition-colors flex items-center gap-1.5 py-1 ${
                    active ? 'text-primary-accent' : 'text-charcoal/75 hover:text-charcoal'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  {label}
                  {/* Gold underline bar */}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-primary-accent transition-all duration-300 ease-out ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Center: Brand Logo */}
          <Link href="/" className="flex flex-col items-center shrink-0">
            <span className="font-display text-2xl lg:text-[28px] tracking-[0.28em] font-semibold text-charcoal hover:text-primary-accent transition-colors duration-300">
              AGARAM
            </span>
            <span className="font-sans text-[9px] lg:text-[10px] tracking-[0.55em] text-charcoal/50 mt-0.5 uppercase">
              SILKS &amp; HERITAGE
            </span>
          </Link>

          {/* Right: Actions */}
          <div className="flex items-center space-x-4 lg:space-x-6">

            {/* WhatsApp CTA — desktop only */}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-2 bg-[#25D366] hover:bg-[#1fbc5a] text-white font-sans text-[11px] font-bold tracking-wider px-4 py-2 rounded-full transition-all duration-300 hover:scale-[1.03] shadow-sm shadow-green-900/20"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              ORDER NOW
            </a>

            {/* Wishlist */}
            <button
              onClick={() => setWishlistOpen(true)}
              className="relative text-charcoal hover:text-primary-accent transition-colors focus:outline-none"
              aria-label="Open wishlist"
            >
              <Heart className="w-5 h-5 stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-silk-red text-white text-[9px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center border border-cream">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative text-charcoal hover:text-primary-accent transition-colors focus:outline-none"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-charcoal text-white text-[9px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center border border-cream">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed inset-y-0 left-0 z-50 w-full max-w-[300px] bg-cream shadow-2xl flex flex-col lg:hidden overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-charcoal/8 px-6 py-5">
                <div className="flex flex-col">
                  <span className="font-display text-xl tracking-[0.22em] font-semibold text-charcoal">AGARAM SILKS</span>
                  <span className="font-sans text-[10px] tracking-[0.4em] text-charcoal/40 uppercase mt-0.5">Heritage Since Kanchipuram</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-charcoal hover:text-primary-accent transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex flex-col px-6 py-8 space-y-1 flex-grow">
                {navLinks.map(({ href, label, icon: Icon }) => {
                  const active = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-3.5 border-b border-charcoal/5 font-sans text-base font-medium tracking-[0.05em] transition-colors ${
                        active ? 'text-primary-accent' : 'text-charcoal/80 hover:text-charcoal'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {Icon && <Icon className="w-4.5 h-4.5" />}
                        {label.charAt(0) + label.slice(1).toLowerCase()}
                      </span>
                      <ChevronRight className="w-4 h-4 text-charcoal/30" />
                    </Link>
                  );
                })}
              </nav>

              {/* WhatsApp CTA */}
              <div className="px-6 pb-8 border-t border-charcoal/5 pt-6 space-y-3">
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1fbc5a] text-white font-sans font-bold text-sm py-3.5 rounded-xl transition-all duration-300 shadow-md"
                >
                  <MessageCircle className="w-4.5 h-4.5" />
                  Order on WhatsApp
                </a>
                <p className="font-sans text-[10px] text-charcoal/35 text-center tracking-wider">
                  +91 90802 05899 · agaramsilksandsarees@gmail.com
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
