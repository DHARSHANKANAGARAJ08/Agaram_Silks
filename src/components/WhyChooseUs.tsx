"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Award, Sparkles, Scroll, Globe, Users, Star } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 100, suffix: '%', label: 'Pure Silk Certified' },
  { value: 35, suffix: '+', label: 'Master Weaver Families' },
  { value: 1200, suffix: '+', label: 'Happy Customers' },
  { value: 240, suffix: 'h', label: 'Max Weave Hours' },
];

const values = [
  {
    icon: Award,
    title: "Pure Silk Certified",
    description: "Every saree bears the official Silk Mark label, validating genuine mulberry silk threads on double-warp looms."
  },
  {
    icon: Sparkles,
    title: "Handwoven Craft",
    description: "Woven by master weavers from the Kanchipuram Guild, taking 80–240 hours of rigorous manual loom-work per saree."
  },
  {
    icon: Scroll,
    title: "Authentic Designs",
    description: "We preserve classic temple iconography, historical border patterns, and zari compositions passed down through generations."
  },
  {
    icon: Globe,
    title: "Worldwide Express",
    description: "Complimentary premium shipping worldwide. All orders are dispatched in protective cedar-lined presentation boxes."
  }
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us" className="bg-ivory">

      {/* Stats Strip — Dark */}
      <div className="bg-charcoal silk-texture relative overflow-hidden py-16 lg:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/5 via-transparent to-silk-red/5 pointer-events-none" />
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex flex-col items-center text-center space-y-2"
              >
                <span className="font-display text-4xl lg:text-5xl font-bold text-primary-accent">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </span>
                <span className="font-sans text-xs text-white/50 tracking-widest uppercase font-medium">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 lg:py-[130px]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">

          <div className="border border-charcoal/8 rounded-3xl p-10 lg:p-16 bg-white/50 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary-accent/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-silk-red/3 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-[600px] mb-16 space-y-4">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-primary-accent fill-primary-accent" />
                <span className="label-sm text-primary-accent tracking-[0.28em]">OUR GUARANTEE</span>
              </div>
              <h2 className="headline-lg text-charcoal font-semibold">Why Choose Agaram Silks</h2>
              <div className="gold-divider w-24" />
              <p className="font-sans text-charcoal/50 text-sm font-light leading-relaxed">
                We maintain absolute integrity in sourcing, dyeing, weaving, and finishing each piece.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {values.map((val, index) => {
                const IconComp = val.icon;
                return (
                  <motion.div
                    key={val.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                    className="group flex flex-col space-y-4 items-start p-5 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-300 -mx-2"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-primary-accent/10 border border-primary-accent/15 flex items-center justify-center text-primary-accent group-hover:bg-primary-accent group-hover:text-white transition-all duration-300 shadow-sm">
                      <IconComp className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-charcoal group-hover:text-primary-accent transition-colors duration-300">
                      {val.title}
                    </h3>
                    <p className="font-sans text-xs text-charcoal/55 leading-relaxed font-light">
                      {val.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
export default WhyChooseUs;
