import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import WishlistDrawer from '@/components/WishlistDrawer';

export const metadata = {
  title: 'Journal | Agaram Silks & Sarees',
  description: 'Stories from the loom — insights on silk heritage, care guides, and behind-the-scenes from Agaram Silks.',
};

const articles = [
  {
    category: 'SILK CARE',
    title: 'How to Preserve Your Kanchipuram Silk Saree for Generations',
    excerpt: 'Expert tips from our master weavers on storing, airing, and maintaining the lustre of your pure silk heirloom.',
    date: 'June 2025',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop',
  },
  {
    category: 'HERITAGE',
    title: 'The Art of Zari: Gold Thread Weaving in Kanchipuram',
    excerpt: 'A deep dive into the ancient craft of zari weaving — how molten gold becomes the soul of a bridal saree.',
    date: 'May 2025',
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
  },
  {
    category: 'BRIDAL',
    title: 'Choosing Your Bridal Saree: A Complete Guide',
    excerpt: 'From fabric weight to border width, discover what makes the perfect Kanchipuram bridal saree for your special day.',
    date: 'April 2025',
    image: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=800&auto=format&fit=crop',
  },
  {
    category: 'CULTURE',
    title: 'Temple Motifs and Their Sacred Meanings',
    excerpt: 'Unravel the symbolism behind peacocks, elephants, and lotus patterns woven into our temple border sarees.',
    date: 'March 2025',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop',
  },
];

export default function JournalPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Page Header */}
        <div className="bg-charcoal text-cream py-16 px-6 lg:px-20 text-center">
          <span className="label-sm text-primary-accent tracking-[0.25em] block mb-3">STORIES FROM THE LOOM</span>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-cream leading-tight">
            The Journal
          </h1>
          <div className="w-16 h-px bg-primary-accent mx-auto mt-4 mb-4" />
          <p className="font-sans text-cream/60 text-sm max-w-[500px] mx-auto leading-relaxed">
            Insights on silk heritage, weaving traditions, and the artisans who keep them alive.
          </p>
        </div>

        {/* Articles Grid */}
        <section className="py-20 lg:py-[100px] bg-cream">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {articles.map((article) => (
                <article key={article.title} className="group flex flex-col bg-white border border-charcoal/5 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex flex-col space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-[10px] text-primary-accent tracking-widest font-semibold uppercase">{article.category}</span>
                      <span className="font-sans text-[11px] text-charcoal/40">{article.date}</span>
                    </div>
                    <h2 className="font-display text-lg font-semibold text-charcoal leading-snug group-hover:text-primary transition-colors">
                      {article.title}
                    </h2>
                    <p className="font-sans text-sm text-charcoal/60 leading-relaxed font-light">
                      {article.excerpt}
                    </p>
                    <a
                      href={`https://wa.me/919080205899?text=Hello Agaram Silks! I read your journal article: "${article.title}" and would like to know more.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center font-sans text-xs text-primary-accent font-semibold tracking-wider uppercase pt-2 hover:gap-2 transition-all"
                    >
                      Ask Us About This →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
    </div>
  );
}
