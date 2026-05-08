'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const products = [
{
  id: 1,
  name: 'Standard Hardwood Bag',
  weight: '10kg',
  price: 'UGX 54,000',
  pricePerKg: 'UGX 5,400/kg',
  badge: 'Best Seller',
  badgeClass: 'badge-new',
  description: 'Perfect for home fireplaces and wood-burning stoves.',
  burnTime: '~8 hours',
  image: "https://images.unsplash.com/photo-1553501076-478960aec1de",
  imageAlt: 'Stacked compressed wood briquettes on rustic wooden surface, warm amber tones, natural texture',
  href: '/product'
},
{
  id: 2,
  name: 'Premium Hardwood Bundle',
  weight: '20kg',
  price: 'UGX 97,000',
  pricePerKg: 'UGX 4,850/kg',
  badge: 'Save 10%',
  badgeClass: 'badge-eco',
  description: 'Double-pack for regular users — reduced cost per kg.',
  burnTime: '~16 hours',
  image: "https://images.unsplash.com/photo-1636537087387-ba5ad1df3dc0",
  imageAlt: 'Forest landscape with tall green trees at sunrise, misty atmospheric morning light, deep green shadows',
  href: '/product'
},
{
  id: 3,
  name: 'Bulk Trade Pallet',
  weight: '500kg',
  price: 'UGX 1,800,000',
  pricePerKg: 'UGX 3,600/kg',
  badge: 'B2B',
  badgeClass: 'badge-b2b',
  description: 'Full pallet for restaurants, venues, and trade buyers.',
  burnTime: '~400 hours',
  image: "https://images.unsplash.com/photo-1660778094579-7fafa338af1f",
  imageAlt: 'Sunlight streaming through dense forest canopy creating dappled light patterns on forest floor, deep earthy tones',
  href: '/product'
},
{
  id: 4,
  name: 'Starter Taster Pack',
  weight: '5kg',
  price: 'UGX 32,000',
  pricePerKg: 'UGX 6,400/kg',
  badge: 'Try First',
  badgeClass: 'badge-eco',
  description: 'New to briquettes? Try before you commit to a larger order.',
  burnTime: '~4 hours',
  image: "https://images.unsplash.com/photo-1599849734672-d1dae94cc937",
  imageAlt: 'Bright sunlit forest path with green trees on both sides, natural light, warm golden tones, peaceful woodland',
  href: '/product'
}];


export default function ProductShowcase() {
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
      { threshold: 0.1 }
    );
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="fade-up stagger-1">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-primary mb-4">
              Our Range
            </p>
            <h2 className="font-display text-section-xl text-foreground">
              Shop briquettes
            </h2>
          </div>
          <Link
            href="/product"
            className="fade-up stagger-2 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">
            
            View all products <Icon name="ArrowRightIcon" size={15} />
          </Link>
        </div>

        {/* Product Grid — 4 cards, 4-col desktop, 2-col tablet, 1-col mobile */}
        {/* BENTO AUDIT: 4 cards, uniform grid, no empty cells */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products?.map((product, i) => (
          /* col: product card */
          <div key={product?.id} className={`fade-up stagger-${Math.min(i + 1, 4)} product-card group`}>
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <AppImage
                src={product?.image}
                alt={product?.imageAlt}
                fill
                className="object-cover card-hover-img card-hover-img-grayscale"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
              
                <div className="absolute top-3 left-3">
                  <span className={`badge ${product?.badgeClass}`}>{product?.badge}</span>
                </div>
              </div>
              {/* Info */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg text-card-foreground leading-tight">
                    {product?.name}
                  </h3>
                  <span className="text-xs font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded-full shrink-0">
                    {product?.weight}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {product?.description}
                </p>
                <div className="flex items-center gap-3 mb-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Icon name="FireIcon" size={12} className="text-accent" />
                    {product?.burnTime}
                  </span>
                  <span className="text-border">·</span>
                  <span>{product?.pricePerKg}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl text-foreground">{product?.price}</span>
                  <Link
                  href={product?.href}
                  className="btn-primary text-xs px-4 py-2.5">
                  
                    Order
                    <Icon name="ArrowRightIcon" size={13} />
                  </Link>
                </div>
              </div>
            </div>)
          )}
        </div>
      </div>
    </section>);

}