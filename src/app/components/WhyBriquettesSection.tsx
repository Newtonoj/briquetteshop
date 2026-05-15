'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const stats = [
  {
    value: '2×',
    label: 'Longer Burn Time',
    detail: 'One 10kg bag replaces 20kg of seasoned firewood. Less restocking, more warmth.',
    icon: 'FireIcon',
  },
  {
    value: '40%',
    label: 'Fewer Emissions',
    detail: 'Eco Premium Briquettes burn more completely — less smoke, less particulate matter, cleaner air.',
    icon: 'CloudIcon',
  },
  {
    value: '15%',
    label: 'Lower Cost Per Hour',
    detail: 'Per kilowatt-hour of heat output, Eco Premium Briquettes beat coal and firewood on price.',
    icon: 'CurrencyPoundIcon',
  },
];

export default function WhyBriquettesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.fade-up').forEach((el) => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-24 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="fade-up stagger-1">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-primary mb-4">
              Why Briquettes?
            </p>
            <h2 className="font-display text-section-xl text-foreground">
              The smarter<br />
              <span className="italic opacity-75">fuel choice</span>
            </h2>
          </div>
          <div className="fade-up stagger-2 max-w-sm">
            <p className="text-base text-muted-foreground leading-relaxed">
              Manufactured from sustainably harvested biomass waste, compressed under high pressure with no additives or binders.
            </p>
            <Link
              href="/product"
              className="inline-flex items-center gap-2 mt-4 text-sm font-bold text-primary hover:gap-3 transition-all"
            >
              See all products <Icon name="ArrowRightIcon" size={15} />
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`fade-up stagger-${i + 2} stat-border-left py-4`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon name={stat.icon as 'FireIcon'} size={18} className="text-primary" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
              <p className="font-display text-6xl md:text-7xl text-foreground tracking-tight mb-3">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">{stat.detail}</p>
            </div>
          ))}
        </div>

        {/* Comparison callout */}
        <div className="fade-up stagger-4 mt-16 p-8 md:p-10 rounded-3xl bg-foreground text-secondary flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-secondary/60 mb-2">
              For Businesses
            </p>
            <h3 className="font-display text-3xl md:text-4xl text-secondary">
              Bulk pricing from 500kg+ at UGX 1,200/kg
            </h3>
            <p className="text-secondary/70 mt-2 text-sm leading-relaxed">
              Restaurants, event venues, and industrial clients — contact us for a custom quote with scheduled deliveries.
            </p>
          </div>
          <Link href="/product#bulk" className="btn-accent shrink-0 text-sm px-8 py-4">
            Get a Quote <Icon name="BuildingOfficeIcon" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}