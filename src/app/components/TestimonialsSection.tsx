'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const testimonials = [
{
  name: 'Margaret Thornton',
  role: 'Homeowner, Bristol',
  stars: 5,
  quote:
  "Switched from logs two winters ago and haven't looked back. The briquettes are cleaner to handle, light easily, and my lounge stays warm for hours on just a few pieces.",
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1fcc1787b-1763299824847.png",
  avatarAlt: 'Middle-aged woman with warm smile, natural lighting, professional headshot',
  verified: true
},
{
  name: 'James Okafor',
  role: 'Head Chef, The Copper Kettle Restaurant',
  stars: 5,
  quote:
  "We use them in our outdoor pizza oven. Consistent heat, minimal ash, and the bulk pallet pricing makes it genuinely cost-effective compared to what we were paying for charcoal.",
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1674a5d18-1777283292397.png",
  avatarAlt: 'Professional male chef with confident expression, studio lighting',
  verified: true
},
{
  name: 'Fiona MacLeod',
  role: 'B&B Owner, Scottish Highlands',
  stars: 5,
  quote:
  "Our guests always comment on the lovely warm fires. The local delivery is a lifesaver — we're fairly remote and the team always accommodates our schedule.",
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d78fa8e6-1773508582787.png",
  avatarAlt: 'Friendly woman with light brown hair smiling outdoors, natural light',
  verified: true
}];


export default function TestimonialsSection() {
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
    <section ref={sectionRef} className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="fade-up stagger-1">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-primary mb-4">
              What Customers Say
            </p>
            <h2 className="font-display text-section-xl text-foreground">
              Trusted by<br />
              <span className="italic opacity-75">340+ households</span>
            </h2>
          </div>
          <div className="fade-up stagger-2 flex items-center gap-3">
            <div className="flex -space-x-2">
              {testimonials?.map((t) =>
              <div key={t?.name} className="w-9 h-9 rounded-full overflow-hidden border-2 border-background">
                  <AppImage
                  src={t?.avatar}
                  alt={t?.avatarAlt}
                  width={36}
                  height={36}
                  className="object-cover w-full h-full" />
                
                </div>
              )}
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">4.9 out of 5</p>
              <p className="text-xs text-muted-foreground">Based on 340 orders</p>
            </div>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials?.map((t, i) =>
          <div
            key={t?.name}
            className={`fade-up stagger-${i + 2} bg-card border border-border rounded-3xl p-7 flex flex-col gap-4`}>
            
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t?.stars })?.map((_, j) =>
              <Icon key={j} name="StarIcon" size={14} className="text-accent" variant="solid" />
              )}
              </div>
              <p className="text-base text-card-foreground leading-relaxed flex-1">
                &ldquo;{t?.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-border">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                  <AppImage
                  src={t?.avatar}
                  alt={t?.avatarAlt}
                  width={40}
                  height={40}
                  className="object-cover w-full h-full" />
                
                </div>
                <div>
                  <p className="text-sm font-bold text-card-foreground">{t?.name}</p>
                  <p className="text-xs text-muted-foreground">{t?.role}</p>
                </div>
                {t?.verified &&
              <div className="ml-auto">
                    <Icon name="CheckBadgeIcon" size={18} className="text-primary" variant="solid" />
                  </div>
              }
              </div>
            </div>
          )}
        </div>

        {/* B2B CTA Panel */}
        <div className="fade-up stagger-4 relative overflow-hidden rounded-3xl bg-primary p-10 md:p-14">
          <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-1/2 w-48 h-48 bg-accent/20 rounded-full translate-y-1/2" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-primary-foreground">
              <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/60 mb-3">
                Business & Trade
              </p>
              <h3 className="font-display text-3xl md:text-4xl text-white mb-3">
                Need 500kg or more?
              </h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-md">
                We supply restaurants, distilleries, event venues, and industrial clients with scheduled bulk deliveries at trade pricing. Invoicing available.
              </p>
              <div className="flex flex-wrap gap-4 mt-5 text-xs text-white/60 font-medium">
                {['Trade pricing from 500kg', 'Scheduled deliveries', 'Invoice billing', 'Account manager']?.map((item) =>
                <span key={item} className="flex items-center gap-1.5">
                    <Icon name="CheckCircleIcon" size={13} className="text-accent" />
                    {item}
                  </span>
                )}
              </div>
            </div>
            <Link href="/product#bulk" className="btn-accent shrink-0 text-sm px-8 py-4">
              Request a Quote
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>);

}