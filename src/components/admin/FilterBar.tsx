"use client";

import React, { useState } from 'react';
import { Calendar, X } from 'lucide-react';
import '@/app/globals.css';

interface FilterState {
  from?: string;
  to?: string;
}

interface Props {
  onChange: (filters: FilterState) => void;
}

export default function FilterBar({ onChange }: Props) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const apply = () => {
    const f: FilterState = {};
    if (from) f.from = from;
    if (to) f.to = to;
    onChange(f);
  };

  const clear = () => {
    setFrom('');
    setTo('');
    onChange({});
  };

  return (
    <div className="flex items-center gap-4 mb-4">
      <div className="flex items-center space-x-2">
        <Calendar className="w-5 h-5 text-primary-accent" />
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="bg-charcoal/40 border border-white/20 rounded px-2 py-1 text-white"
          placeholder="From"
        />
      </div>
      <div className="flex items-center space-x-2">
        <Calendar className="w-5 h-5 text-primary-accent" />
        <input
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="bg-charcoal/40 border border-white/20 rounded px-2 py-1 text-white"
          placeholder="To"
        />
      </div>
      <button
        onClick={apply}
        className="bg-primary-accent text-white px-4 py-2 rounded-md hover:bg-primary-accent/90 transition"
      >
        Apply
      </button>
      <button
        onClick={clear}
        className="flex items-center text-white/60 hover:text-white"
        title="Clear"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
