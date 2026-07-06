"use client";

import React, { useEffect, useState } from 'react';
import { Search, Calendar, Check, AlertCircle, ShoppingBag, ArrowLeft, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import '@/app/globals.css';

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  customerName: string;
  whatsapp: string;
  email: string;
  items: OrderItem[];
  total: number;
  status: 'Pending' | 'Weaving' | 'Shipped' | 'Completed';
  date: string;
}

const statusOptions = ['Pending', 'Weaving', 'Shipped', 'Completed'];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedStatus !== 'All') params.append('status', selectedStatus);
      if (searchQuery) params.append('search', searchQuery);
      if (dateFrom) params.append('from', dateFrom);
      if (dateTo) params.append('to', dateTo);

      const res = await fetch(`/api/admin/orders?${params.toString()}`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [selectedStatus, dateFrom, dateTo]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadOrders();
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: orderId, status: newStatus }),
      });
      if (res.ok) {
        // Update local state
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: newStatus as any } : o))
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
        <div>
          <span className="font-sans text-primary-accent text-xs tracking-[0.25em] font-semibold uppercase block mb-1">
            BOUTIQUE LOGISTICS
          </span>
          <h1 className="font-display text-3xl font-bold text-white tracking-wide">
            Order Management
          </h1>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#121212] border border-white/5 rounded-2xl p-6 space-y-4">
        <form onSubmit={handleSearch} className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Search input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search patron name, WhatsApp or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/4 border border-white/8 rounded-xl pl-11 pr-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-primary-accent placeholder-white/30 transition-all duration-300"
            />
          </div>

          {/* Status selector */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-[#161616] border border-white/8 rounded-xl px-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-primary-accent transition-all duration-300"
            >
              <option value="All">All Statuses</option>
              {statusOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Date from */}
          <div className="relative">
            <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full bg-white/4 border border-white/8 rounded-xl pl-11 pr-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-primary-accent transition-all duration-300"
            />
          </div>

          {/* Date to */}
          <div className="relative">
            <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full bg-white/4 border border-white/8 rounded-xl pl-11 pr-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-primary-accent transition-all duration-300"
            />
          </div>
        </form>

        <div className="flex gap-2 justify-end">
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedStatus('All');
              setDateFrom('');
              setDateTo('');
            }}
            className="font-sans text-xs text-white/40 hover:text-white transition-colors py-2 px-4 rounded-xl border border-white/5 hover:border-white/10"
          >
            Clear Filters
          </button>
          <button
            onClick={loadOrders}
            className="bg-primary-accent hover:bg-primary-accent/90 text-white font-sans text-xs font-bold tracking-wider uppercase py-2.5 px-6 rounded-xl transition-all shadow-md shadow-primary-accent/15"
          >
            Search Patronage
          </button>
        </div>
      </div>

      {/* Orders Table list */}
      <div className="bg-[#121212] border border-white/5 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-t-2 border-b-2 border-primary-accent"></div>
            <p className="font-sans text-xs text-white/40">Gathering weavers records...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <AlertCircle className="w-10 h-10 text-white/20" />
            <p className="font-sans text-sm text-white/50">No orders matching current query</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-white/2 border-b border-white/5">
                <tr>
                  <th className="px-6 py-4 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">Order Code</th>
                  <th className="px-6 py-4 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">Patron Details</th>
                  <th className="px-6 py-4 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">Purchased Items</th>
                  <th className="px-6 py-4 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">Total Price</th>
                  <th className="px-6 py-4 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">Artisan Status</th>
                  <th className="px-6 py-4 text-left font-sans text-[11px] font-bold text-white/40 tracking-wider uppercase">Placed Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/4">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/1 transition-all group">
                    {/* Order Code */}
                    <td className="px-6 py-5 font-sans text-xs font-bold text-white align-top">
                      {order.id}
                    </td>

                    {/* Patron details */}
                    <td className="px-6 py-5 align-top space-y-1">
                      <p className="font-sans text-xs font-bold text-white/95">{order.customerName}</p>
                      <a
                        href={`https://wa.me/${order.whatsapp?.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 font-sans text-[11px] text-[#25D366] hover:underline"
                      >
                        <MessageCircle className="w-3 h-3" />
                        {order.whatsapp}
                      </a>
                      <p className="font-sans text-[10px] text-white/40">{order.email}</p>
                    </td>

                    {/* Purchased items list */}
                    <td className="px-6 py-5 align-top max-w-xs">
                      <div className="space-y-1.5">
                        {order.items && order.items.length > 0 ? (
                          order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-[11px] font-sans text-white/70">
                              <span className="truncate pr-2">{item.name}</span>
                              <span className="font-semibold text-white/40 shrink-0">x{item.quantity}</span>
                            </div>
                          ))
                        ) : (
                          <span className="text-[11px] font-sans text-white/35 italic">No details logged</span>
                        )}
                      </div>
                    </td>

                    {/* Total Price */}
                    <td className="px-6 py-5 align-top font-sans text-xs font-bold text-primary-accent">
                      {formatPrice(order.total)}
                    </td>

                    {/* Status updater dropdown */}
                    <td className="px-6 py-5 align-top">
                      <div className="relative">
                        <select
                          disabled={updatingId === order.id}
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className={`w-32 bg-[#161616] border rounded-lg px-2.5 py-1.5 font-sans text-[10px] font-bold tracking-wider uppercase focus:outline-none transition-colors duration-300 cursor-pointer ${
                            order.status === 'Completed' ? 'border-green-500/30 text-green-400' :
                            order.status === 'Shipped' ? 'border-blue-500/30 text-blue-400' :
                            order.status === 'Weaving' ? 'border-yellow-500/30 text-yellow-400' :
                            'border-red-500/30 text-silk-red'
                          }`}
                        >
                          {statusOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#121212] text-white font-sans text-[10px] uppercase">
                              {opt}
                            </option>
                          ))}
                        </select>
                        {updatingId === order.id && (
                          <div className="absolute top-1/2 -translate-y-1/2 right-2 w-3.5 h-3.5 border-2 border-t-transparent border-primary-accent rounded-full animate-spin" />
                        )}
                      </div>
                    </td>

                    {/* Placed Date */}
                    <td className="px-6 py-5 align-top font-sans text-[11px] text-white/30">
                      {new Date(order.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
