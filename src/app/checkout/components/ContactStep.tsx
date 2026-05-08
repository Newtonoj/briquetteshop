'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import type { CheckoutData } from './CheckoutFlow';

interface Props {
  data: CheckoutData['contact'];
  onChange: (v: Partial<CheckoutData['contact']>) => void;
  onNext: () => void;
}

export default function ContactStep({ data, onChange, onNext }: Props) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-3xl text-foreground mb-1">Contact Information</h2>
        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/product" className="text-primary font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>

      {/* Guest / Account toggle */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onChange({ createAccount: false })}
          className={`p-4 rounded-2xl border-2 text-left transition-all ${
            !data.createAccount ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
          }`}
        >
          <div className="flex items-center gap-2 mb-1">
            <Icon name="UserIcon" size={16} className="text-primary" />
            <span className="text-sm font-bold text-foreground">Guest</span>
          </div>
          <p className="text-xs text-muted-foreground">No account needed</p>
        </button>
        <button
          type="button"
          onClick={() => onChange({ createAccount: true })}
          className={`p-4 rounded-2xl border-2 text-left transition-all ${
            data.createAccount ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
          }`}
        >
          <div className="flex items-center gap-2 mb-1">
            <Icon name="UserPlusIcon" size={16} className="text-primary" />
            <span className="text-sm font-bold text-foreground">Create Account</span>
          </div>
          <p className="text-xs text-muted-foreground">Save order history & addresses</p>
        </button>
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
          Email Address *
        </label>
        <input
          type="email"
          required
          placeholder="your@email.com"
          value={data.email}
          onChange={(e) => onChange({ email: e.target.value })}
          className="input-field"
        />
      </div>

      {/* Name */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
            First Name *
          </label>
          <input
            type="text"
            required
            placeholder="Emma"
            value={data.firstName}
            onChange={(e) => onChange({ firstName: e.target.value })}
            className="input-field"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
            Last Name *
          </label>
          <input
            type="text"
            required
            placeholder="Clarke"
            value={data.lastName}
            onChange={(e) => onChange({ lastName: e.target.value })}
            className="input-field"
          />
        </div>
      </div>

      {/* Phone */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
          Phone Number *
        </label>
        <input
          type="tel"
          required
          placeholder="07700 900 123"
          value={data.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
          className="input-field"
        />
        <p className="text-xs text-muted-foreground">For delivery coordination only</p>
      </div>

      {/* Password if creating account */}
      {data.createAccount && (
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
            Create Password *
          </label>
          <input
            type="password"
            required={data.createAccount}
            placeholder="Min. 8 characters"
            value={data.password}
            onChange={(e) => onChange({ password: e.target.value })}
            className="input-field"
          />
        </div>
      )}

      <button type="submit" className="btn-primary justify-center text-sm py-4">
        Continue to Delivery
        <Icon name="ArrowRightIcon" size={16} />
      </button>
    </form>
  );
}