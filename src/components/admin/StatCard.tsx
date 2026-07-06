"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
}

export default function StatCard({ title, value, icon, change }: StatCardProps) {
  return (
    <motion.div
      className="bg-[#121212] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-primary-accent/30 transition-all duration-300 shadow-xl"
      whileHover={{ y: -4 }}
    >
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary-accent/3 rounded-full blur-2xl group-hover:bg-primary-accent/8 transition-colors duration-500 pointer-events-none" />

      <div className="flex items-center justify-between mb-4">
        <span className="font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">
          {title}
        </span>
        <div className="w-9 h-9 rounded-xl bg-white/3 border border-white/5 flex items-center justify-center text-primary-accent group-hover:bg-primary-accent/10 group-hover:border-primary-accent/20 transition-all duration-350 shrink-0">
          {icon}
        </div>
      </div>

      <div className="space-y-1.5">
        <h3 className="font-display text-2xl font-bold text-white tracking-wide">
          {value}
        </h3>
        {change && (
          <p className="font-sans text-[10px] text-primary-accent/80 font-medium tracking-wide">
            ✦ {change}
          </p>
        )}
      </div>
    </motion.div>
  );
}
