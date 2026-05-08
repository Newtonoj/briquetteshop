import React from 'react';
import Header from '@/components/Header';
import CheckoutFlow from '@/app/checkout/components/CheckoutFlow';

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <CheckoutFlow />
      </div>
    </main>
  );
}