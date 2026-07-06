"use client";

import React, { useEffect, useState } from 'react';
import StatCard from '@/components/admin/StatCard';
import { ShoppingBag, Users, Coins, Sparkles, Clock, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import '@/app/globals.css';

interface Order {
  id: string;
  customerName: string;
  whatsapp: string;
  email: string;
  total: number;
  status: 'Pending' | 'Weaving' | 'Shipped' | 'Completed';
  date: string;
}

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    uniqueCustomers: 0,
    pendingOrders: 0,
    weeklyOrders: 0,
    monthlyOrders: 0
  });

  const loadData = async () => {
    try {
      const res = await fetch('/api/admin/orders');
      const data: Order[] = await res.json();
      setOrders(data);

      const totalSales = data.reduce((acc, curr) => acc + (curr.total || 0), 0);
      const uniqueC = new Set(data.map(o => o.whatsapp)).size;
      const pending = data.filter(o => o.status === 'Pending').length;

      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      const oneMonthAgo = new Date();
      oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);

      const weekly = data.filter(o => new Date(o.date) >= oneWeekAgo).length;
      const monthly = data.filter(o => new Date(o.date) >= oneMonthAgo).length;

      setStats({
        totalSales,
        totalOrders: data.length,
        uniqueCustomers: uniqueC,
        pendingOrders: pending,
        weeklyOrders: weekly,
        monthlyOrders: monthly
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="space-y-8 relative pb-10">
      {/* Top Welcome Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
        <div>
          <span className="font-sans text-primary-accent text-xs tracking-[0.25em] font-semibold uppercase block mb-1">
            ATELIER INSIGHTS
          </span>
          <h1 className="font-display text-3xl font-bold text-white tracking-wide">
            Workspace Overview
          </h1>
        </div>
        <div className="flex items-center gap-2 bg-[#25D366]/10 border border-[#25D366]/20 rounded-xl px-4 py-2.5">
          <div className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
          <span className="font-sans text-xs text-white/80 font-medium">WhatsApp Sync Connected</span>
        </div>
      </div>

      {/* Stats Tiles Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <StatCard
          title="Total Heritage Value"
          value={formatPrice(stats.totalSales)}
          icon={<Coins className="w-5 h-5 text-primary-accent" />}
          change="+12% this month"
        />
        <StatCard
          title="Atelier Orders"
          value={stats.totalOrders}
          icon={<ShoppingBag className="w-5 h-5 text-primary-accent" />}
          change={`${stats.weeklyOrders} new this week`}
        />
        <StatCard
          title="Guild Patrons (Customers)"
          value={stats.uniqueCustomers}
          icon={<Users className="w-5 h-5 text-primary-accent" />}
          change="Sourced globally"
        />
        <StatCard
          title="Awaiting Weave (Pending)"
          value={stats.pendingOrders}
          icon={<Clock className="w-5 h-5 text-silk-red" />}
          change="Requires confirmation"
        />
      </motion.div>

      {/* Main Grid: Analytical Visual + Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* SVG Sales Trend Chart */}
        <div className="lg:col-span-2 bg-[#121212] border border-white/5 rounded-2xl p-6 relative overflow-hidden silk-texture">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary-accent/5 rounded-full blur-2xl" />
          
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">Weaving Value Trend</h3>
              <p className="font-sans text-xs text-white/40 mt-0.5">Estimated earnings across calendar events</p>
            </div>
            <span className="font-sans text-[10px] text-primary-accent border border-primary-accent/20 bg-primary-accent/5 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
              Real-time
            </span>
          </div>

          {/* Luxury SVG Line Chart */}
          <div className="h-64 relative flex items-end">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200">
              <defs>
                <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary-accent)" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="var(--color-primary-accent)" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              
              {/* Grid Lines */}
              <line x1="0" y1="50" x2="500" y2="50" stroke="rgba(255,255,255,0.03)" strokeDasharray="5 5" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(255,255,255,0.03)" strokeDasharray="5 5" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="rgba(255,255,255,0.03)" strokeDasharray="5 5" />

              {/* Area under line */}
              <path
                d="M 0 160 Q 100 130 200 90 T 400 60 T 500 40 L 500 200 L 0 200 Z"
                fill="url(#chart-grad)"
              />

              {/* Line path */}
              <path
                d="M 0 160 Q 100 130 200 90 T 400 60 T 500 40"
                fill="none"
                stroke="var(--color-primary-accent)"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="drop-shadow-[0_4px_12px_rgba(212,175,55,0.3)]"
              />

              {/* Glowing Nodes */}
              <circle cx="200" cy="90" r="5" fill="#ffffff" stroke="var(--color-primary-accent)" strokeWidth="3" />
              <circle cx="400" cy="60" r="5" fill="#ffffff" stroke="var(--color-primary-accent)" strokeWidth="3" />
              <circle cx="500" cy="40" r="6" fill="#ffffff" stroke="var(--color-primary-accent)" strokeWidth="3" />
            </svg>
          </div>

          <div className="flex justify-between items-center text-white/30 font-sans text-[10px] tracking-wider font-semibold uppercase mt-4 pt-4 border-t border-white/5">
            <span>May</span>
            <span>Jun</span>
            <span>Jul (Current)</span>
          </div>
        </div>

        {/* Action Panel / Quick Alerts */}
        <div className="bg-[#121212] border border-white/5 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-primary-accent">
              <Sparkles className="w-4 h-4" />
              <h3 className="font-display text-base font-semibold text-white">Curator Panel Actions</h3>
            </div>
            <p className="font-sans text-xs text-white/55 leading-relaxed font-light">
              Quickly manage boutique operations, add fresh weaves to collection showcases, and monitor guest inquiry logs.
            </p>
            <div className="space-y-3 pt-2">
              <Link
                href="/admin/share-collection"
                className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-primary-accent/30 bg-white/2 hover:bg-primary-accent/5 transition-all duration-300 group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-accent" />
                  <span className="font-sans text-xs text-white/80">Manage Gallery Shares</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-white/30 group-hover:text-primary-accent group-hover:translate-x-0.5 transition-all" />
              </Link>
              <Link
                href="/admin/orders"
                className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-primary-accent/30 bg-white/2 hover:bg-primary-accent/5 transition-all duration-300 group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-silk-red" />
                  <span className="font-sans text-xs text-white/80">Incoming WhatsApp Inquiries</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-white/30 group-hover:text-primary-accent group-hover:translate-x-0.5 transition-all" />
              </Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 mt-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-green-500/10 border border-green-500/25 flex items-center justify-center text-green-400">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <p className="font-sans text-xs text-white/80 font-bold">100% Secure SSL</p>
                <p className="font-sans text-[10px] text-white/30 font-light">Next.js API layer protection</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Recent Orders Overview */}
      <div className="bg-[#121212] border border-white/5 rounded-2xl p-6 relative">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">Recent Atelier Inquiries</h3>
            <p className="font-sans text-xs text-white/40 mt-0.5">Awaiting custom layout setup or shipment verification</p>
          </div>
          <Link
            href="/admin/orders"
            className="flex items-center gap-1.5 font-sans text-xs text-primary-accent hover:text-primary-accent/80 hover:underline"
          >
            <span>View All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/5">
          <table className="min-w-full">
            <thead className="bg-white/2 border-b border-white/5">
              <tr>
                <th className="px-5 py-3.5 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">Order ID</th>
                <th className="px-5 py-3.5 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">Customer</th>
                <th className="px-5 py-3.5 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">WhatsApp</th>
                <th className="px-5 py-3.5 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">Total</th>
                <th className="px-5 py-3.5 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">Status</th>
                <th className="px-5 py-3.5 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/4">
              {orders.slice(0, 4).map((order) => (
                <tr key={order.id} className="hover:bg-white/1 transition-all">
                  <td className="px-5 py-4 font-sans text-xs font-bold text-white">{order.id}</td>
                  <td className="px-5 py-4 font-sans text-xs font-medium text-white/95">{order.customerName}</td>
                  <td className="px-5 py-4">
                    <a
                      href={`https://wa.me/${order.whatsapp?.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 font-sans text-xs text-[#25D366] hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      {order.whatsapp}
                    </a>
                  </td>
                  <td className="px-5 py-4 font-sans text-xs font-bold text-primary-accent">{formatPrice(order.total)}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider ${
                      order.status === 'Completed' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                      order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                      order.status === 'Weaving' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 animate-pulse' :
                      'bg-red-500/10 text-silk-red border border-red-500/20'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-sans text-[11px] text-white/30">{new Date(order.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
