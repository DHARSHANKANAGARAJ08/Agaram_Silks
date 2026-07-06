"use client";

import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Save, ArrowLeft, Sparkles, Image } from 'lucide-react';
import '@/app/globals.css';

interface ShareItem {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
}

export default function EditShare() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  
  const [item, setItem] = useState<ShareItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        const res = await fetch(`/api/admin/shares/${id}`);
        // If single get returns array or not found, fall back to list search
        if (res.ok) {
          const data = await res.json();
          if (data && data.id) {
            setItem(data);
            setLoading(false);
            return;
          }
        }
        
        // Fallback: search in list
        const resList = await fetch('/api/admin/shares');
        const listData: ShareItem[] = await resList.json();
        const found = listData.find((i) => i.id === id);
        setItem(found || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!item) return;
    const { name, value } = e.target;
    setItem({ ...item, [name]: value } as ShareItem);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!item) return;

    setSaving(true);
    try {
      await fetch(`/api/admin/shares/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
      });
      router.push('/admin/share-collection');
      router.refresh();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-2">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-t-2 border-b-2 border-primary-accent"></div>
        <p className="font-sans text-xs text-white/40">Gathering composition metadata...</p>
      </div>
    );
  }
  
  if (!item) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-4">
        <p className="text-red-400 font-sans text-sm">Composition records not found.</p>
        <button onClick={() => router.back()} className="text-primary-accent underline text-xs font-sans">
          Go Back
        </button>
      </div>
    );
  }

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
          CURATOR EDITOR
        </span>
        <h1 className="font-display text-3xl font-bold text-white tracking-wide">
          Edit Share Look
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
            name="title"
            required
            placeholder="e.g. Swarna Mayil Weaving Detail"
            value={item.title}
            onChange={handleChange}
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
              name="imageUrl"
              required
              placeholder="e.g. https://images.unsplash.com/photo-..."
              value={item.imageUrl}
              onChange={handleChange}
              className="w-full bg-white/4 border border-white/8 rounded-xl pl-11 pr-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-primary-accent"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-sans font-bold text-white/55 tracking-wider uppercase mb-2">
            Description
          </label>
          <textarea
            name="description"
            required
            placeholder="Describe the weave style, zari features or details of the look..."
            value={item.description}
            onChange={handleChange}
            className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 font-sans text-xs text-white h-32 focus:outline-none focus:border-primary-accent resize-none"
          />
        </div>

        {item.imageUrl && (
          <div className="space-y-2">
            <span className="block text-[11px] font-sans font-bold text-white/55 tracking-wider uppercase">Image Preview</span>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 max-w-sm bg-black">
              <img src={item.imageUrl} alt="Preview" className="object-cover w-full h-full" onError={(e)=>{(e.target as HTMLElement).style.display='none'}} />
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
            disabled={saving}
            className="bg-primary-accent hover:bg-primary-accent/90 text-white font-sans text-xs font-bold tracking-wider uppercase py-3 px-8 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-primary-accent/20"
          >
            {saving ? (
              <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
