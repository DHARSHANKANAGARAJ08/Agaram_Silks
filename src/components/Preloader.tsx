import React from 'react';

// Simple glass‑morphism preloader with a subtle pulse
const Preloader: React.FC = () => (
  <div className="flex items-center justify-center min-h-screen bg-white/30 backdrop-blur-sm">
    <div className="w-12 h-12 border-4 border-primary-accent border-t-transparent rounded-full animate-spin" />
  </div>
);

export default Preloader;
