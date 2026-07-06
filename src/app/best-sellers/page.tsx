import React, { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import BestSellers from '@/components/BestSellers';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import WishlistDrawer from '@/components/WishlistDrawer';
import Preloader from '@/components/Preloader';

export const metadata = {
  title: 'Best Sellers | Agaram Silks & Sarees',
  description: 'Explore our most sought-after silk sarees chosen by heritage wearers and brides worldwide.',
};

export default function BestSellersPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Page Hero Banner */}
        <div className="bg-charcoal text-cream py-16 px-6 lg:px-20 text-center">
          <span className="label-sm text-primary-accent tracking-[0.25em] block mb-3">OUR MASTERPIECES</span>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-cream leading-tight">
            The Best Sellers
          </h1>
          <div className="w-16 h-px bg-primary-accent mx-auto mt-4 mb-4" />
          <p className="font-sans text-cream/60 text-sm max-w-[500px] mx-auto leading-relaxed">
            Sought-after silk sarees chosen by heritage wearers and brides worldwide for their unique weaves.
          </p>
        </div>
        <Suspense fallback={<Preloader />}>
          <BestSellers />
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
    </div>
  );
}
