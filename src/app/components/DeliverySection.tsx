'use client';

import React, { useState, useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const faqs = [
  {
    question: 'What areas do you deliver to?',
    answer:
      'We currently deliver within Kampala and surrounding areas from our depot in Kisaasi, Kulambiro. Enter your location at checkout to confirm availability. We also offer a free collection option from our depot Monday–Saturday, 8am–5pm.',
  },
  {
    question: 'How much does delivery cost?',
    answer:
      'Delivery is UGX 15,000 for standard orders. Orders over UGX 150,000 qualify for free local delivery. Bulk orders (500kg+) include free delivery within our zone.',
  },
  {
    question: 'How quickly will my order arrive?',
    answer:
      'Standard delivery is next working day for orders placed before 2pm. Same-day delivery is available on Tuesdays and Thursdays for orders placed before 10am (subject to availability).',
  },
  {
    question: 'Can I collect in person?',
    answer:
      'Yes — free collection is available from our Bristol depot. Select "Local Collection" at checkout and choose your preferred collection slot. We\'ll confirm by email.',
  },
  {
    question: 'How are orders packaged for delivery?',
    answer:
      'Bags are wrapped in heavy-duty moisture-resistant packaging and delivered on a standard pallet or in a box depending on order size. We aim for zero single-use plastic.',
  },
];

const pickupPoints = [
  { name: 'Kisaasi Depot', address: 'Kisaasi, Kulambiro, Kampala, Uganda', hours: 'Mon–Sat 8am–5pm', type: 'depot' },
  { name: 'Nakawa Collection Point', address: 'Nakawa Industrial Area, Kampala, Uganda', hours: 'Mon–Sun 9am–6pm', type: 'partner' },
  { name: 'Ntinda Drop-off', address: 'Ntinda Trading Centre, Kampala, Uganda', hours: 'Sat–Sun 8am–2pm', type: 'partner' },
];

export default function DeliverySection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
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
    <section ref={sectionRef} id="delivery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="fade-up stagger-1 mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-primary mb-4">
            Delivery & Collection
          </p>
          <h2 className="font-display text-section-xl text-foreground">
            Local delivery<br />
            <span className="italic opacity-75">done right</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Left: Pickup Points + Zone info */}
          <div className="fade-up stagger-2">
            {/* Delivery zone visual */}
            <div className="relative rounded-3xl overflow-hidden bg-secondary/50 border border-border mb-8 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon name="MapPinIcon" size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Kampala delivery zone</p>
                  <p className="text-xs text-muted-foreground">Kisaasi, Kulambiro & surrounding areas</p>
                </div>
              </div>
              {/* Abstract zone map */}
              <div className="relative h-40 flex items-center justify-center">
                <div className="absolute w-36 h-36 rounded-full border-2 border-dashed border-primary/20 bg-primary/5" />
                <div className="absolute w-24 h-24 rounded-full border-2 border-dashed border-primary/35 bg-primary/8" />
                <div className="absolute w-12 h-12 rounded-full bg-primary/20 border-2 border-primary/50 flex items-center justify-center">
                  <Icon name="BuildingStorefrontIcon" size={16} className="text-primary" />
                </div>
                {/* Dots for collection points */}
                <div className="absolute top-6 right-14 w-3 h-3 rounded-full bg-accent border-2 border-background" />
                <div className="absolute bottom-6 left-12 w-3 h-3 rounded-full bg-accent border-2 border-background" />
              </div>
              <p className="text-xs text-muted-foreground text-center mt-2">
                Enter your area at checkout to confirm delivery availability
              </p>
            </div>

            {/* Pickup points */}
            <h3 className="font-display text-xl text-foreground mb-4">Collection Points</h3>
            <div className="flex flex-col gap-3">
              {pickupPoints?.map((point) => (
                <div
                  key={point?.name}
                  className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card hover:border-primary/40 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center shrink-0 mt-0.5">
                    <Icon
                      name={point?.type === 'depot' ? 'BuildingStorefrontIcon' : 'MapPinIcon'}
                      size={16}
                      className="text-muted-foreground"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-card-foreground">{point?.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{point?.address}</p>
                    <p className="text-xs text-primary font-medium mt-1">{point?.hours}</p>
                  </div>
                  {point?.type === 'depot' && (
                    <span className="ml-auto badge badge-new text-xs shrink-0">Main</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: FAQ */}
          <div className="fade-up stagger-3">
            <h3 className="font-display text-xl text-foreground mb-6">Delivery FAQs</h3>
            <div className="flex flex-col gap-3">
              {faqs?.map((faq, i) => (
                <div
                  key={i}
                  className="border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left gap-4"
                    aria-expanded={openFaq === i}
                  >
                    <span className="text-sm font-bold text-foreground">{faq?.question}</span>
                    <div className={`shrink-0 w-7 h-7 rounded-full border border-border flex items-center justify-center transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>
                      <Icon name="PlusIcon" size={14} className="text-muted-foreground" />
                    </div>
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
                      {faq?.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Contact strip */}
            <div className="mt-8 p-5 rounded-2xl bg-muted/60 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Icon name="ChatBubbleLeftRightIcon" size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">Need help with delivery?</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Call <a href="tel:+256700000000" className="text-primary font-medium hover:underline">+256 700 000000</a> or email{' '}
                  <a href="mailto:delivery@ecoglobalenergies.com" className="text-primary font-medium hover:underline">delivery@ecoglobalenergies.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
