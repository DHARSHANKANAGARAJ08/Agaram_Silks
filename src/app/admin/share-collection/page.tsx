"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Pencil, Trash2, Plus, Sparkles, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import '@/app/globals.css';

interface ShareItem {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
}

export default function ShareCollectionList() {
  const [items, setItems] = useState<ShareItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/shares');
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this look from the curation gallery?')) return;
    try {
      await fetch(`/api/admin/shares/${id}`, { method: 'DELETE' });
      load();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-6">
        <div>
          <span className="font-sans text-primary-accent text-xs tracking-[0.25em] font-semibold uppercase block mb-1">
            GALLERY CURATION
          </span>
          <h1 className="font-display text-3xl font-bold text-white tracking-wide">
            Share Collections
          </h1>
        </div>
        <Link
          href="/admin/share-collection/new"
          className="inline-flex items-center gap-2 bg-primary-accent hover:bg-primary-accent/90 text-white font-sans text-xs font-bold tracking-wider uppercase px-5 py-3 rounded-xl transition-all shadow-lg shadow-primary-accent/15 hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" /> Add New Look
        </Link>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-3">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-t-2 border-b-2 border-primary-accent"></div>
          <p className="font-sans text-xs text-white/40">Gathering gallery layout...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="bg-[#121212] border border-white/5 rounded-2xl p-16 text-center space-y-4 max-w-xl mx-auto">
          <ImageIcon className="w-12 h-12 text-white/10 mx-auto" />
          <p className="font-sans text-sm text-white/55">Gallery is currently empty</p>
          <p className="font-sans text-xs text-white/35 font-light leading-relaxed">
            Begin curating your boutique grid by adding your first handcrafted look details.
          </p>
          <Link
            href="/admin/share-collection/new"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-primary-accent hover:underline pt-2"
          >
            Create first look <Plus className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        /* Dynamic Grid Layout */
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <AnimatePresence>
            {items.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="bg-[#121212] border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-primary-accent/30 transition-all duration-300"
              >
                {/* Photo aspect */}
                <div className="relative aspect-[4/5] overflow-hidden bg-black border-b border-white/5">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="font-sans text-[10px] text-white/60 font-light flex items-center gap-1">
                      ID: {item.id} <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 space-y-4 flex-grow flex flex-col justify-between bg-gradient-to-b from-[#121212] to-[#0d0d0d]">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-sm font-semibold text-white group-hover:text-primary-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[11px] text-white/50 leading-relaxed line-clamp-3 font-light">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex gap-2 pt-4 border-t border-white/5">
                    <Link
                      href={`/admin/share-collection/${item.id}`}
                      className="flex-1 flex items-center justify-center gap-1.5 border border-white/10 hover:border-white/20 text-white/80 hover:text-white font-sans text-xs font-semibold py-2 rounded-xl transition-all"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 border border-red-500/20 hover:border-red-500/40 text-red-400 hover:text-red-300 font-sans text-xs font-semibold py-2 rounded-xl transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
