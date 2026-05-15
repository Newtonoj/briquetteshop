'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const products = [
{
  id: 1,
  name: 'Standard Eco Premium Briquettes',
  weight: '10kg',
  price: 'UGX 13,000',
  pricePerKg: 'UGX 1,300/kg',
  badge: 'Best Seller',
  badgeClass: 'badge-new',
  description: 'Perfect for home fireplaces and cooking stoves.',
  burnTime: '~8 hours',
  image: "/assets/images/WhatsApp_Image_2026-05-13_at_21.59.42__2_-1778828623288.jpeg",
  imageAlt: 'Eco Premium Briquettes stacked neatly, compressed biomass fuel, natural earthy texture',
  href: '/product'
},
{
  id: 2,
  name: 'Eco Premium Briquettes Bundle',
  weight: '20kg',
  price: 'UGX 26,000',
  pricePerKg: 'UGX 1,300/kg',
  badge: 'Popular',
  badgeClass: 'badge-eco',
  description: 'Double-pack for regular users — consistent quality every time.',
  burnTime: '~16 hours',
  image: "/assets/images/WhatsApp_Image_2026-05-13_at_21.59.42__3_-1778828623290.jpeg",
  imageAlt: 'Eco Premium Briquettes in bulk quantity, high-density compressed fuel, ready for use',
  href: '/product'
},
{
  id: 3,
  name: 'Bulk Trade Pallet',
  weight: '500kg',
  price: 'UGX 600,000',
  pricePerKg: 'UGX 1,200/kg',
  badge: 'B2B',
  badgeClass: 'badge-b2b',
  description: 'Full pallet for restaurants, venues, and trade buyers. Bulk rate applies.',
  burnTime: '~400 hours',
  image: "/assets/images/WhatsApp_Image_2026-05-13_at_21.59.42__6_-1778828623245.jpeg",
  imageAlt: 'Large quantity of Eco Premium Briquettes for bulk commercial orders, industrial fuel supply',
  href: '/product'
},
{
  id: 4,
  name: 'Starter Taster Pack',
  weight: '5kg',
  price: 'UGX 6,500',
  pricePerKg: 'UGX 1,300/kg',
  badge: 'Try First',
  badgeClass: 'badge-eco',
  description: 'New to briquettes? Try before you commit to a larger order.',
  burnTime: '~4 hours',
  image: "/assets/images/10-1778828556777.jpg",
  imageAlt: 'Eco Premium Briquettes starter pack, small quantity for first-time buyers',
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

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products?.map((product, i) => (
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