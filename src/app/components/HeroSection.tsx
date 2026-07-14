import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <AppImage
          src="https://images.unsplash.com/photo-1702998277858-2606b7a19a96"
          alt="Dense green forest canopy with sunlight filtering through tall trees, lush natural environment, dark rich foliage, deep shadows between trunks"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw" />
        
        {/* Gradient scrim — strong at bottom for text legibility */}
        <div className="absolute inset-0 hero-scrim" />
        {/* Left scrim for content column */}
        <div className="absolute inset-0 hero-scrim-left" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-40 pb-24 min-h-screen flex flex-col justify-end">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/8 backdrop-blur-sm mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce-gentle" />
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-yellow-300/90">
              Eco-Certified Briquettes
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-hero-xl text-yellow-300 mb-6">
            Burns Longer.<br />
            <span className="italic opacity-90">Burns Cleaner.</span>
          </h1>

          {/* Sub */}
          <p className="text-lg md:text-xl text-yellow-200/85 leading-relaxed font-light max-w-lg mb-10">
            Premium compressed wood briquettes for homes and businesses. 
            2× the burn time of firewood, 40% fewer emissions — delivered to your door.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/product" className="btn-primary text-sm px-8 py-4">
              Shop Now
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
            <Link href="/product#bulk" className="btn-secondary text-sm px-8 py-4">
              Get a Bulk Quote
              <Icon name="BuildingOfficeIcon" size={16} />
            </Link>
          </div>

          {/* Trust bar */}
          <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-white/15">
            {[
            { icon: 'LeafIcon', text: 'FSC Certified Wood' },
            { icon: 'TruckIcon', text: 'Local Delivery Only' },
            { icon: 'StarIcon', text: '4.9 / 5 from 340+ orders' }].
            map((item) =>
            <div key={item.text} className="flex items-center gap-2 text-yellow-200/80">
                <Icon name={item.icon as 'LeafIcon'} size={15} className="text-accent" />
                <span className="text-xs font-medium">{item.text}</span>
              </div>
            )}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 right-10 hidden md:flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs uppercase tracking-[0.3em] font-medium">Scroll</span>
          <Icon name="ChevronDownIcon" size={18} className="animate-bounce-gentle" />
        </div>
      </div>
    </section>);

}
