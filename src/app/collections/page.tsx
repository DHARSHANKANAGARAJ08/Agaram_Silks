import React, { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import FeaturedCollections from '@/components/FeaturedCollections';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import WishlistDrawer from '@/components/WishlistDrawer';
import Preloader from '@/components/Preloader';

export const metadata = {
  title: 'Collections | Agaram Silks & Sarees',
  description: 'Discover our curated collections of handwoven Kanchipuram, Bridal, Temple Border, and Designer Silk sarees.',
};

export default function CollectionsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <div className="bg-charcoal text-cream py-16 px-6 lg:px-20 text-center">
          <span className="label-sm text-primary-accent tracking-[0.25em] block mb-3">CURATED EDITORIALS</span>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-cream leading-tight">
            Our Collections
          </h1>
          <div className="w-16 h-px bg-primary-accent mx-auto mt-4 mb-4" />
          <p className="font-sans text-cream/60 text-sm max-w-[500px] mx-auto leading-relaxed">
            Discover Kanchipuram's finest weaves, arranged by occasion and style.
          </p>
        </div>
        <Suspense fallback={<Preloader />}>
          <FeaturedCollections />
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
    </div>
  );
}
