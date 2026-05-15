import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const related = [
{
  name: 'Starter Taster Pack',
  weight: '5kg',
  price: 'UGX 6,500',
  image: "/assets/images/10-1778828556777.jpg",
  imageAlt: 'Eco Premium Briquettes starter pack, small quantity for first-time buyers',
  badge: 'Try First'
},
{
  name: 'Eco Premium Briquettes Bundle',
  weight: '20kg',
  price: 'UGX 26,000',
  image: "/assets/images/WhatsApp_Image_2026-05-13_at_21.59.42__3_-1778828623290.jpeg",
  imageAlt: 'Eco Premium Briquettes 20kg bundle, high-density compressed fuel for regular use',
  badge: 'Popular'
},
{
  name: 'Bulk Trade Pallet',
  weight: '500kg',
  price: 'UGX 600,000',
  image: "/assets/images/WhatsApp_Image_2026-05-13_at_21.59.42__6_-1778828623245.jpeg",
  imageAlt: 'Large quantity Eco Premium Briquettes for bulk commercial orders at discounted rate',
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