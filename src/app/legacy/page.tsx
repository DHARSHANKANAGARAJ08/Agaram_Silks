import React, { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import HeritageStory from '@/components/HeritageStory';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import WishlistDrawer from '@/components/WishlistDrawer';
import Preloader from '@/components/Preloader';

export const metadata = {
  title: 'Our Legacy | Agaram Silks & Sarees',
  description: 'Learn about the rich heritage and craftsmanship of Agaram Silks, rooted in traditional South Indian weaving.',
};

export default function LegacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <div className="bg-charcoal text-cream py-16 px-6 lg:px-20 text-center">
          <span className="label-sm text-primary-accent tracking-[0.25em] block mb-3">THE HOUSE OF AGARAM</span>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-cream leading-tight">
            Our Legacy
          </h1>
          <div className="w-16 h-px bg-primary-accent mx-auto mt-4 mb-4" />
          <p className="font-sans text-cream/60 text-sm max-w-[500px] mx-auto leading-relaxed">
            A heritage rooted in tradition, woven across generations of master craftsmen.
          </p>
        </div>
        <Suspense fallback={<Preloader />}>
          <HeritageStory />
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
    </div>
  );
}
