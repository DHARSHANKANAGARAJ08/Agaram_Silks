"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ShoppingBag, Images, Compass, ShieldAlert, Sparkles, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Orders Management', href: '/admin/orders', icon: ShoppingBag },
    { label: 'Share Collection', href: '/admin/share-collection', icon: Images },
  ];

  return (
    <aside className="w-72 bg-gradient-to-b from-[#161616] to-[#0b0b0b] border-r border-white/8 flex flex-col justify-between p-7 relative overflow-hidden shrink-0">
      {/* Absolute Decorative Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-silk-red/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main section */}
      <div className="space-y-10 relative z-10">
        {/* Brand Header */}
        <div className="flex flex-col space-y-1 pb-6 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl tracking-[0.2em] font-bold bg-gradient-to-r from-white via-cream to-primary-accent bg-clip-text text-transparent">
              AGARAM
            </span>
            <Sparkles className="w-4 h-4 text-primary-accent animate-pulse" />
          </div>
          <span className="font-sans text-[9px] tracking-[0.4em] text-white/30 uppercase font-semibold">
            ATELIER SYSTEM
          </span>
        </div>

        {/* User Session Info */}
        <div className="flex items-center gap-3.5 bg-white/3 border border-white/5 rounded-xl p-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-primary-accent/20 border border-primary-accent/40 flex items-center justify-center text-primary-accent font-display font-semibold text-sm">
              AC
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#161616]" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-sans text-xs font-semibold text-white/90 truncate">Agaram Curator</span>
            <span className="font-sans text-[10px] text-primary-accent/80 font-medium">Head Artisan</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="space-y-2">
          <span className="font-sans text-[10px] tracking-widest text-white/30 font-bold uppercase block pl-2 mb-3">
            Navigation
          </span>
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));

              return (
                <Link key={item.href} href={item.href} className="block relative group">
                  <div
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-300 relative ${
                      isActive
                        ? 'text-white'
                        : 'text-white/50 hover:text-white hover:bg-white/4'
                    }`}
                  >
                    {/* Background slide animation for active state */}
                    {isActive && (
                      <motion.div
                        layoutId="active-nav"
                        className="absolute inset-0 bg-gradient-to-r from-primary-accent/15 to-primary-accent/5 border border-primary-accent/30 rounded-xl"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}

                    <Icon className={`w-4.5 h-4.5 shrink-0 transition-colors relative z-10 ${isActive ? 'text-primary-accent' : 'text-white/40 group-hover:text-primary-accent/80'}`} />
                    <span className="font-sans text-sm font-medium relative z-10 tracking-wide">{item.label}</span>

                    {isActive && (
                      <span className="absolute right-3 w-1.5 h-1.5 rounded-full bg-primary-accent shadow-sm shadow-primary-accent" />
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer Exit actions */}
      <div className="space-y-4 pt-6 border-t border-white/5 relative z-10">
        <Link
          href="/"
          className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-white/55 hover:text-white hover:bg-white/4 transition-colors font-sans text-sm font-medium"
        >
          <Compass className="w-4.5 h-4.5 text-white/30 shrink-0" />
          <span>Customer Site</span>
        </Link>
        <div className="bg-primary-accent/5 border border-primary-accent/15 rounded-xl p-3.5">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-primary-accent mt-0.5 shrink-0" />
            <div className="space-y-1">
              <h5 className="font-sans text-[11px] font-bold text-white/95 tracking-wide">SECURE WORKSPACE</h5>
              <p className="font-sans text-[10px] text-white/40 leading-relaxed">
                All status modifications directly alert buyers via WhatsApp messenger.
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
