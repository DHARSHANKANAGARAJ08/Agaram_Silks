"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Save, ArrowLeft, Sparkles, Image } from 'lucide-react';
import '@/app/globals.css';

export default function NewShareCollection() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !imageUrl) return;

    setLoading(true);
    try {
      const res = await fetch('/api/admin/shares', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, imageUrl, description }),
      });
      if (res.ok) {
        router.push('/admin/share-collection');
        router.refresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-2xl mx-auto space-y-8 pb-12">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-primary-accent hover:text-primary-accent/80 font-sans text-xs tracking-wider uppercase font-semibold"
      >
        <ArrowLeft className="w-4 h-4" /> Back to list
      </button>

      <div>
        <span className="font-sans text-primary-accent text-xs tracking-[0.25em] font-semibold uppercase block mb-1">
          CURATOR COMPOSITION
        </span>
        <h1 className="font-display text-3xl font-bold text-white tracking-wide">
          Add New Share Look
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-[#121212] border border-white/5 rounded-2xl p-8 space-y-6">
        <div className="flex items-center gap-2 text-primary-accent pb-2 border-b border-white/5">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span className="font-sans text-xs font-bold tracking-wider uppercase">METADATA DETAILS</span>
        </div>

        <div>
          <label className="block text-[11px] font-sans font-bold text-white/55 tracking-wider uppercase mb-2">
            Share Title
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Swarna Mayil Weaving Detail"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-primary-accent"
          />
        </div>

        <div>
          <label className="block text-[11px] font-sans font-bold text-white/55 tracking-wider uppercase mb-2">
            Image URL
          </label>
          <div className="relative">
            <Image className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
            <input
              type="url"
              required
              placeholder="e.g. https://images.unsplash.com/photo-..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full bg-white/4 border border-white/8 rounded-xl pl-11 pr-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-primary-accent"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-sans font-bold text-white/55 tracking-wider uppercase mb-2">
            Description
          </label>
          <textarea
            required
            placeholder="Describe the weave style, zari features or details of the look..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 font-sans text-xs text-white h-32 focus:outline-none focus:border-primary-accent resize-none"
          />
        </div>

        {imageUrl && (
          <div className="space-y-2">
            <span className="block text-[11px] font-sans font-bold text-white/55 tracking-wider uppercase">Image Preview</span>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 max-w-sm bg-black">
              <img src={imageUrl} alt="Preview" className="object-cover w-full h-full" onError={(e)=>{(e.target as HTMLElement).style.display='none'}} />
            </div>
          </div>
        )}

        <div className="flex gap-3 justify-end pt-4 border-t border-white/5">
          <button
            type="button"
            onClick={() => router.back()}
            className="border border-white/10 hover:border-white/20 text-white font-sans text-xs font-semibold py-3 px-6 rounded-xl transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-primary-accent hover:bg-primary-accent/90 text-white font-sans text-xs font-bold tracking-wider uppercase py-3 px-8 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-primary-accent/20"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Share Look</span>
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
