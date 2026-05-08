'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import type { CheckoutData } from './CheckoutFlow';

interface CartItem {
  name: string;
  bundle: string;
  qty: number;
  unitPrice: number;
}

interface Props {
  data: CheckoutData;
  cartItems: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  onNext: () => void;
  onBack: () => void;
}

export default function ReviewStep({ data, cartItems, subtotal, deliveryFee, total, onNext, onBack }: Props) {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-3xl text-foreground mb-1">Review Order</h2>
        <p className="text-sm text-muted-foreground">Check everything looks right before payment</p>
      </div>

      {/* Contact summary */}
      <div className="checkout-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">Contact</h3>
          <button className="text-xs text-primary font-medium hover:underline">Edit</button>
        </div>
        <div className="flex flex-col gap-1.5">
          <p className="text-sm font-medium text-foreground">
            {data.contact.firstName} {data.contact.lastName}
          </p>
          <p className="text-sm text-muted-foreground">{data.contact.email}</p>
          <p className="text-sm text-muted-foreground">{data.contact.phone}</p>
          {data.contact.createAccount && (
            <span className="inline-flex items-center gap-1 text-xs text-primary font-medium mt-1">
              <Icon name="CheckCircleIcon" size={13} variant="solid" />
              Account will be created after order
            </span>
          )}
        </div>
      </div>

      {/* Delivery summary */}
      <div className="checkout-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">Delivery</h3>
          <button className="text-xs text-primary font-medium hover:underline">Edit</button>
        </div>
        {data.delivery.method === 'delivery' ? (
          <div className="flex items-start gap-3">
            <Icon name="TruckIcon" size={18} className="text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Home Delivery</p>
              <p className="text-sm text-muted-foreground mt-0.5">
                {data.delivery.address}, {data.delivery.city}, {data.delivery.postcode}
              </p>
              {data.delivery.notes && (
                <p className="text-xs text-muted-foreground mt-1 italic">&ldquo;{data.delivery.notes}&rdquo;</p>
              )}
              <p className="text-xs text-primary font-medium mt-1">Next working day</p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-3">
            <Icon name="BuildingStorefrontIcon" size={18} className="text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Free Collection</p>
              <p className="text-sm text-muted-foreground mt-0.5">
                {data.delivery.pickupPoint === 'depot' ?'Bristol Depot — Unit 12, Avonmouth Industrial Estate, BS11 9AQ'
                  : data.delivery.pickupPoint === 'clifton' ?'Clifton Down Garden Centre, BS8 3HN' :'East Street Market, BS3 4HR'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Items summary */}
      <div className="checkout-card">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">Items</h3>
        <div className="flex flex-col gap-4">
          {cartItems.map((item) => (
            <div key={item.name} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                  <Icon name="CubeIcon" size={18} className="text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.bundle} × {item.qty}</p>
                </div>
              </div>
              <span className="text-sm font-bold text-foreground">
                UGX {(item.unitPrice * item.qty).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-border mt-4 pt-4 flex flex-col gap-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">UGX {subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Delivery</span>
            <span className={`font-medium ${deliveryFee === 0 ? 'text-primary' : ''}`}>
              {deliveryFee === 0 ? 'Free' : `UGX ${deliveryFee.toLocaleString()}`}
            </span>
          </div>
          <div className="flex justify-between text-base font-bold pt-2 border-t border-border mt-1">
            <span>Total</span>
            <span className="font-display text-2xl">UGX {total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          className="btn-outline-dark text-sm py-4 px-6"
        >
          <Icon name="ArrowLeftIcon" size={15} />
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className="btn-primary flex-1 justify-center text-sm py-4"
        >
          Continue to Payment
          <Icon name="ArrowRightIcon" size={16} />
        </button>
      </div>
    </div>
  );
}