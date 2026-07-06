"use client";

import React from 'react';
import { useShop } from '@/context/ShopContext';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '@/data/products';

export const WishlistDrawer: React.FC = () => {
  const { 
    wishlist, 
    wishlistOpen, 
    setWishlistOpen, 
    toggleWishlist, 
    addToCart 
  } = useShop();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  // Resolve product objects from ids
  const favoritedProducts = products.filter(p => wishlist.includes(p.id));

  const handleMoveToCart = (productId: string) => {
    addToCart(productId, 1);
    toggleWishlist(productId); // Remove from wishlist after moving to cart
    setWishlistOpen(false); // Close wishlist drawer
  };

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 z-50 bg-black/35 backdrop-blur-xs"
          />

          {/* Drawer container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-[450px] bg-ivory shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-charcoal/10 flex items-center justify-between">
              <div className="flex items-baseline space-x-2">
                <span className="font-display text-xl tracking-[0.05em] font-semibold text-charcoal">
                  Your Wishlist
                </span>
                <span className="font-sans text-xs text-charcoal/50">
                  ({favoritedProducts.length} {favoritedProducts.length === 1 ? 'item' : 'items'})
                </span>
              </div>
              <button
                onClick={() => setWishlistOpen(false)}
                className="text-charcoal/60 hover:text-charcoal transition-colors p-1"
                aria-label="Close wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Wishlist Items List */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-6">
              {favoritedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <span className="font-display text-lg text-charcoal/50 italic">
                    Your wishlist is empty
                  </span>
                  <p className="font-sans text-sm text-charcoal/40 font-light max-w-[250px]">
                    Curate your favorite traditional silk designs here.
                  </p>
                  <button
                    onClick={() => setWishlistOpen(false)}
                    className="mt-2 bg-charcoal hover:bg-primary-accent text-white px-6 py-2.5 label-md tracking-wider text-xs rounded transition-colors"
                  >
                    DISCOVER SAREES
                  </button>
                </div>
              ) : (
                favoritedProducts.map(product => (
                  <div 
                    key={product.id} 
                    className="flex space-x-4 pb-6 border-b border-charcoal/5 items-start"
                  >
                    {/* Image */}
                    <div className="w-20 h-24 relative overflow-hidden bg-cream shrink-0 border border-charcoal/5 rounded">
                      <img 
                        src={product.images[0]} 
                        alt={product.name}
                        className="object-cover w-full h-full"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between h-full min-h-[96px]">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-display text-base font-semibold text-charcoal leading-tight">
                            {product.name}
                          </h4>
                          <span className="font-sans text-sm font-semibold text-charcoal/80">
                            {formatPrice(product.price)}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-primary-accent mt-1">
                          {product.collection}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between mt-4">
                        <button
                          onClick={() => handleMoveToCart(product.id)}
                          className="flex items-center space-x-1.5 bg-charcoal/5 hover:bg-charcoal hover:text-white px-3 py-1.5 rounded transition-all text-xs font-sans font-medium text-charcoal"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>MOVE TO BAG</span>
                        </button>

                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className="text-charcoal/40 hover:text-error transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom block - close */}
            <div className="p-6 border-t border-charcoal/10 bg-cream/30">
              <button
                onClick={() => setWishlistOpen(false)}
                className="w-full border border-charcoal hover:bg-charcoal hover:text-cream text-charcoal py-3.5 label-md tracking-wider text-xs rounded transition-all duration-300 text-center"
              >
                CLOSE WISHLIST
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default WishlistDrawer;
