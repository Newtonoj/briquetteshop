'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppLogo from '@/components/ui/AppLogo';

interface Props {
  orderNumber: string;
  email: string;
  total: number;
}

export default function ConfirmationStep({ orderNumber, email, total }: Props) {
  const nextSteps = [
    {
      icon: 'EnvelopeIcon',
      title: 'Confirmation email sent',
      detail: `We've sent your order details to ${email || 'your email address'}.`,
    },
    {
      icon: 'TruckIcon',title: 'Delivery scheduled',detail: 'Your briquettes will be delivered next working day (orders before 2pm). We\'ll call 30 minutes ahead.',
    },
    {
      icon: 'PhoneIcon',
      title: 'Questions? We\'re here',
      detail: 'Call +256 700 000000 or email delivery@ecoglobalenergies.com',
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="border-b border-border px-6 md:px-10 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AppLogo size={28} />
          <span className="font-display text-base text-foreground">Eco Global Energies</span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 md:px-10 py-16">
        <div className="max-w-xl w-full text-center">
          {/* Success icon */}
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
            <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
              <Icon name="CheckIcon" size={28} className="text-primary-foreground" />
            </div>
          </div>

          <h1 className="font-display text-4xl md:text-5xl text-foreground mb-3">
            Order Confirmed!
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed mb-2">
            Thank you for your order. Your briquettes are on their way.
          </p>

          {/* Order number */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-muted border border-border mt-4 mb-10">
            <Icon name="ReceiptPercentIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm font-bold text-foreground">Order {orderNumber}</span>
            <span className="text-sm text-muted-foreground">· UGX {total.toLocaleString()}</span>
          </div>

          {/* Next steps */}
          <div className="flex flex-col gap-4 mb-10 text-left">
            {nextSteps.map((step, i) => (
              <div key={i} className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon name={step.icon as 'EnvelopeIcon'} size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{step.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Account creation prompt */}
          <div className="p-6 rounded-2xl bg-secondary/50 border border-border mb-8">
            <p className="text-sm font-bold text-foreground mb-1">Save time on your next order</p>
            <p className="text-xs text-muted-foreground mb-4">
              Create a free account to track this order, save your address, and reorder in one click.
            </p>
            <button className="btn-primary text-xs px-6 py-3 mx-auto">
              <Icon name="UserPlusIcon" size={14} />
              Create Account
            </button>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-primary text-sm px-8 py-4">
              <Icon name="HomeIcon" size={16} />
              Back to Home
            </Link>
            <Link href="/product" className="btn-outline-dark text-sm px-8 py-4">
              <Icon name="ShoppingBagIcon" size={16} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
