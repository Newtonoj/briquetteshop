'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import type { CheckoutData } from './CheckoutFlow';

interface Props {
  data: CheckoutData['payment'];
  onChange: (v: Partial<CheckoutData['payment']>) => void;
  total: number;
  onConfirm: () => void;
  onBack: () => void;
}

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2);
  return digits;
}

export default function PaymentStep({ data, onChange, total, onConfirm, onBack }: Props) {
  const [processing, setProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onConfirm();
    }, 1800);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-3xl text-foreground mb-1">Payment</h2>
        <div className="flex items-center gap-2 mt-2">
          <Icon name="LockClosedIcon" size={13} className="text-primary" />
          <p className="text-xs text-muted-foreground">256-bit SSL encrypted · Your card details are never stored</p>
        </div>
      </div>

      {/* Card type icons */}
      <div className="flex items-center gap-3">
        {['Visa', 'MC', 'Amex', 'PayPal'].map((card) => (
          <div
            key={card}
            className="px-3 py-1.5 rounded-lg border border-border bg-muted/40 text-xs font-bold text-muted-foreground"
          >
            {card}
          </div>
        ))}
      </div>

      {/* Card number */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
          Card Number *
        </label>
        <div className="relative">
          <input
            type="text"
            required
            placeholder="4242 4242 4242 4242"
            value={data.cardNumber}
            onChange={(e) => onChange({ cardNumber: formatCardNumber(e.target.value) })}
            className="input-field pr-12"
            inputMode="numeric"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <Icon name="CreditCardIcon" size={18} className="text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Name on card */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
          Name on Card *
        </label>
        <input
          type="text"
          required
          placeholder="Emma Clarke"
          value={data.nameOnCard}
          onChange={(e) => onChange({ nameOnCard: e.target.value })}
          className="input-field"
        />
      </div>

      {/* Expiry + CVV */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
            Expiry Date *
          </label>
          <input
            type="text"
            required
            placeholder="MM/YY"
            value={data.expiry}
            onChange={(e) => onChange({ expiry: formatExpiry(e.target.value) })}
            className="input-field"
            inputMode="numeric"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
            CVV *
          </label>
          <div className="relative">
            <input
              type="text"
              required
              placeholder="123"
              maxLength={4}
              value={data.cvv}
              onChange={(e) => onChange({ cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
              className="input-field pr-10"
              inputMode="numeric"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Icon name="QuestionMarkCircleIcon" size={16} className="text-muted-foreground" />
            </div>
          </div>
        </div>
      </div>

      {/* Billing address note */}
      <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border">
        <input
          type="checkbox"
          id="sameBilling"
          defaultChecked
          className="w-4 h-4 accent-primary cursor-pointer"
        />
        <label htmlFor="sameBilling" className="text-sm text-foreground cursor-pointer">
          Billing address same as delivery address
        </label>
      </div>

      {/* Total reminder */}
      <div className="flex items-center justify-between p-5 rounded-2xl bg-primary/8 border border-primary/20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Amount due today</p>
          <p className="font-display text-3xl text-foreground mt-1">UGX {total.toLocaleString()}</p>
        </div>
        <Icon name="ShieldCheckIcon" size={32} className="text-primary/40" />
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={processing}
          className="btn-outline-dark text-sm py-4 px-6 disabled:opacity-50"
        >
          <Icon name="ArrowLeftIcon" size={15} />
          Back
        </button>
        <button
          type="submit"
          disabled={processing}
          className="btn-primary flex-1 justify-center text-sm py-4 disabled:opacity-70"
        >
          {processing ? (
            <>
              <Icon name="ArrowPathIcon" size={17} className="animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Icon name="LockClosedIcon" size={16} />
              Pay UGX {total.toLocaleString()}
            </>
          )}
        </button>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        By placing this order you agree to our{' '}
        <a href="#" className="text-primary hover:underline">Terms of Service</a>
        {' '}and{' '}
        <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
      </p>
    </form>
  );
}