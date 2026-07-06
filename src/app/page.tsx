"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HeritageStory from "@/components/HeritageStory";
import FeaturedCollections from "@/components/FeaturedCollections";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import InstagramGallery from "@/components/InstagramGallery";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col min-h-screen"
    >
      {/* Sticky navigation bar */}
      <Navbar />

      <main className="flex-grow">
        {/* Editorial Hero Banner */}
        <Hero />

        {/* Brand Legacy / Story Split Section */}
        <HeritageStory />

        {/* Saree Categories Grid */}
        <FeaturedCollections />

        {/* Quality Values & Shipping Guarantee */}
        <WhyChooseUs />

        {/* Client Reviews */}
        <Testimonials />

        {/* Editorial Instagram Gallery */}
        <InstagramGallery />

        {/* Newsletter Signup Form */}
        <Newsletter />
      </main>

      {/* Dark Luxury Footer */}
      <Footer />

      {/* Cart & Wishlist Drawer slide-overs */}
      <CartDrawer />
      <WishlistDrawer />
    </motion.div>
  );
}
