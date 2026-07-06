"use client";

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Instagram, Facebook, MessageCircle, Users, ExternalLink } from 'lucide-react';

const WHATSAPP_GROUP = 'https://chat.whatsapp.com/GtrtNWgt64IE6OHzO1eB58?s=cl&p=a&mlu=2';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] text-cream border-t border-cream/5">

      {/* Top CTA Strip */}
      <div className="border-b border-cream/5 py-8">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-white/70 font-sans text-sm">
            <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" />
            <span>Order directly via WhatsApp — personal, fast & trusted.</span>
          </div>
          <div className="flex gap-3">
            <a
              href="https://wa.me/919080205899?text=Hello%20Agaram%20Silks!%20I%27d%20like%20to%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1fbc5a] text-white font-sans font-bold text-xs tracking-wider px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-[1.03]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WHATSAPP: +91 90802 05899
            </a>
            <a
              href={WHATSAPP_GROUP}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/8 hover:bg-white/15 text-white border border-white/12 font-sans font-semibold text-xs tracking-wider px-5 py-2.5 rounded-full transition-all duration-300"
            >
              <Users className="w-3.5 h-3.5 text-primary-accent" />
              JOIN GROUP
            </a>
          </div>
        </div>
      </div>

      {/* Main footer body */}
      <div className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

          {/* Brand column */}
          <div className="flex flex-col space-y-6">
            <div className="flex flex-col">
              <span className="font-display text-2xl tracking-[0.28em] font-semibold text-white">AGARAM</span>
              <span className="font-sans text-[10px] tracking-[0.55em] text-cream/40 mt-1 uppercase">SILKS &amp; HERITAGE</span>
            </div>
            <p className="font-sans text-sm text-cream/55 leading-relaxed font-light">
              Rooted in traditional South Indian craftsmanship. Pure silk sarees crafted to become timeless family heirlooms.
            </p>
            <div className="flex flex-col gap-2.5 text-sm text-cream/55 font-light">
              <a href="mailto:agaramsilksandsarees@gmail.com" className="flex items-center gap-2.5 hover:text-primary-accent transition-colors">
                <Mail className="w-3.5 h-3.5 text-primary-accent shrink-0" />
                agaramsilksandsarees@gmail.com
              </a>
              <a href="tel:+919080205899" className="flex items-center gap-2.5 hover:text-primary-accent transition-colors">
                <Phone className="w-3.5 h-3.5 text-primary-accent shrink-0" />
                +91 90802 05899
              </a>
            </div>
            <div className="flex items-center space-x-3">
              <a href="#" className="w-9 h-9 rounded-full border border-cream/10 flex items-center justify-center hover:bg-primary-accent hover:border-primary-accent transition-all duration-300 text-cream/60 hover:text-white">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-cream/10 flex items-center justify-center hover:bg-primary-accent hover:border-primary-accent transition-all duration-300 text-cream/60 hover:text-white">
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={WHATSAPP_GROUP}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-cream/10 flex items-center justify-center hover:bg-[#25D366] hover:border-[#25D366] transition-all duration-300 text-cream/60 hover:text-white"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div className="flex flex-col space-y-6 lg:pl-8">
            <h4 className="label-sm tracking-[0.18em] text-white font-semibold">COLLECTIONS</h4>
            <ul className="space-y-3.5">
              {['Kanchipuram Silk', 'Bridal Collection', 'Temple Border Sarees', 'Designer Custom Silks', 'Festive Edit'].map(item => (
                <li key={item}>
                  <Link href="/collections" className="font-sans text-sm text-cream/55 hover:text-primary-accent transition-colors font-light">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-6">
            <h4 className="label-sm tracking-[0.18em] text-white font-semibold">QUICK LINKS</h4>
            <ul className="space-y-3.5">
              {[
                { label: 'Order via WhatsApp', href: '/order' },
                { label: 'Best Sellers', href: '/best-sellers' },
                { label: 'Our Legacy', href: '/legacy' },
                { label: 'Heritage Journal', href: '/journal' },
                { label: 'All Collections', href: '/collections' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="font-sans text-sm text-cream/55 hover:text-primary-accent transition-colors font-light">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & WhatsApp Group */}
          <div className="flex flex-col space-y-6">
            <h4 className="label-sm tracking-[0.18em] text-white font-semibold">THE ATELIER</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-cream/55 font-light leading-relaxed">
                <MapPin className="w-4 h-4 text-primary-accent shrink-0 mt-0.5" />
                <span>45, Sannathi Street, Heritage District, Kanchipuram – 631501, TN, India</span>
              </li>
            </ul>

            {/* WhatsApp Group Box */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col gap-3">
              <p className="font-sans text-xs text-cream/55 font-light leading-relaxed">
                Join our exclusive WhatsApp group for first access to new arrivals and special offers.
              </p>
              <a
                href={WHATSAPP_GROUP}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#25D366] hover:text-white font-sans text-xs font-semibold tracking-wider transition-colors"
              >
                <Users className="w-4 h-4" />
                Join WhatsApp Group
                <ExternalLink className="w-3 h-3 ml-auto" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/5 py-7">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-cream/30 font-light">
            © {new Date().getFullYear()} Agaram Silks. All Rights Reserved. Crafted with respect for heritage.
          </p>
          <div className="flex items-center gap-6 text-xs text-cream/30 font-light">
            <span className="text-primary-accent font-semibold tracking-wider">✦ SILK MARK CERTIFIED</span>
            <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cream transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
