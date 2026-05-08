import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const related = [
{
  name: 'Starter Taster Pack',
  weight: '5kg',
  price: 'UGX 32,000',
  image: "https://images.unsplash.com/photo-1667665094171-682702f3939b",
  imageAlt: 'Mountain landscape at sunrise with misty forest, natural scenic view, warm tones',
  badge: 'Try First'
},
{
  name: 'Premium Bundle',
  weight: '20kg',
  price: 'UGX 97,000',
  image: "https://images.unsplash.com/photo-1689882435394-2da8582933b5",
  imageAlt: 'Sunlit forest with tall trees and green canopy, bright natural light filtering through',
  badge: 'Save 10%'
},
{
  name: 'Bulk Trade Pallet',
  weight: '500kg',
  price: 'UGX 1,800,000',
  image: "https://images.unsplash.com/photo-1732734111144-fce64983c8f3",
  imageAlt: 'Forest path with golden morning light filtering through tall green trees',
  badge: 'B2B'
}];


export default function RelatedProducts() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 border-t border-border">
      <div className="flex items-end justify-between mb-10">
        <h2 className="font-display text-3xl md:text-4xl text-foreground">You might also like</h2>
        <Link href="/product" className="hidden md:flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">
          View all <Icon name="ArrowRightIcon" size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {related?.map((item) =>
        <Link key={item?.name} href="/product" className="product-card group block">
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <AppImage
              src={item?.image}
              alt={item?.imageAlt}
              fill
              className="object-cover card-hover-img card-hover-img-grayscale"
              sizes="(max-width: 640px) 100vw, 33vw" />
            
              <div className="absolute top-3 left-3">
                <span className="badge badge-eco">{item?.badge}</span>
              </div>
            </div>
            <div className="p-5 flex items-center justify-between">
              <div>
                <p className="font-display text-lg text-card-foreground">{item?.name}</p>
                <p className="text-xs text-muted-foreground">{item?.weight}</p>
              </div>
              <span className="font-display text-xl text-foreground">{item?.price}</span>
            </div>
          </Link>
        )}
      </div>
    </section>);

}