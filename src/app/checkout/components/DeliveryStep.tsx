'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import type { CheckoutData } from './CheckoutFlow';

interface Props {
  data: CheckoutData['delivery'];
  onChange: (v: Partial<CheckoutData['delivery']>) => void;
  onNext: () => void;
  onBack: () => void;
}

const pickupPoints = [
  { id: 'kisaasi', name: 'Kisaasi Depot', address: 'Kisaasi, Kulambiro, Kampala, Uganda', hours: 'Mon–Sat 8am–5pm' },
  { id: 'nakawa', name: 'Nakawa Collection Point', address: 'Nakawa Industrial Area, Kampala, Uganda', hours: 'Mon–Sun 9am–6pm' },
  { id: 'ntinda', name: 'Ntinda Drop-off', address: 'Ntinda Trading Centre, Kampala, Uganda', hours: 'Sat–Sun 8am–2pm' },
];

export default function DeliveryStep({ data, onChange, onNext, onBack }: Props) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-3xl text-foreground mb-1">Delivery Method</h2>
        <p className="text-sm text-muted-foreground">Kampala & surrounding areas</p>
      </div>

      {/* Method toggle */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onChange({ method: 'delivery' })}
          className={`p-5 rounded-2xl border-2 text-left transition-all ${
            data.method === 'delivery' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
          }`}
        >
          <Icon name="TruckIcon" size={20} className="text-primary mb-2" />
          <p className="text-sm font-bold text-foreground">Home Delivery</p>
          <p className="text-xs text-muted-foreground mt-0.5">£4.99 · Free over £40</p>
          <p className="text-xs text-primary font-medium mt-1">Next working day</p>
        </button>
        <button
          type="button"
          onClick={() => onChange({ method: 'pickup' })}
          className={`p-5 rounded-2xl border-2 text-left transition-all ${
            data.method === 'pickup' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
          }`}
        >
          <Icon name="BuildingStorefrontIcon" size={20} className="text-primary mb-2" />
          <p className="text-sm font-bold text-foreground">Free Collection</p>
          <p className="text-xs text-muted-foreground mt-0.5">Pick up at your convenience</p>
          <p className="text-xs text-primary font-medium mt-1">Always free</p>
        </button>
      </div>

      {/* Delivery address */}
      {data.method === 'delivery' && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
              Street Address *
            </label>
            <input
              type="text"
              required
              placeholder="12 Maple Street"
              value={data.address}
              onChange={(e) => onChange({ address: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
                City *
              </label>
              <input
                type="text"
                required
                placeholder="Kampala"
                value={data.city}
                onChange={(e) => onChange({ city: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
                Postcode *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Ntinda, Kololo"
                value={data.postcode}
                onChange={(e) => onChange({ postcode: e.target.value })}
                className="input-field"
              />
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/60 border border-border">
            <Icon name="InformationCircleIcon" size={16} className="text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              We deliver within Kampala and surrounding areas. If your location is outside our zone, we&apos;ll contact you to arrange collection.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
              Delivery Notes (optional)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Leave at side gate if no answer"
              value={data.notes}
              onChange={(e) => onChange({ notes: e.target.value })}
              className="input-field resize-none"
            />
          </div>
        </div>
      )}

      {/* Pickup point selector */}
      {data.method === 'pickup' && (
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground mb-1">
            Select Collection Point *
          </p>
          {pickupPoints.map((pt) => (
            <button
              key={pt.id}
              type="button"
              onClick={() => onChange({ pickupPoint: pt.id })}
              className={`p-5 rounded-2xl border-2 text-left transition-all flex items-start gap-4 ${
                data.pickupPoint === pt.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
              }`}
            >
              <div className={`w-5 h-5 rounded-full border-2 shrink-0 mt-0.5 flex items-center justify-center ${
                data.pickupPoint === pt.id ? 'border-primary bg-primary' : 'border-muted-foreground'
              }`}>
                {data.pickupPoint === pt.id && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{pt.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{pt.address}</p>
                <p className="text-xs text-primary font-medium mt-1">{pt.hours}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          className="btn-outline-dark text-sm py-4 px-6"
        >
          <Icon name="ArrowLeftIcon" size={15} />
          Back
        </button>
        <button type="submit" className="btn-primary flex-1 justify-center text-sm py-4">
          Continue to Review
          <Icon name="ArrowRightIcon" size={16} />
        </button>
      </div>
    </form>
  );
}
