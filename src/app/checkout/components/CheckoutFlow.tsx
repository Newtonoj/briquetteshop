'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppLogo from '@/components/ui/AppLogo';
import ContactStep from './ContactStep';
import DeliveryStep from './DeliveryStep';
import ReviewStep from './ReviewStep';
import PaymentStep from './PaymentStep';
import ConfirmationStep from './ConfirmationStep';

export type CheckoutData = {
  contact: {
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    createAccount: boolean;
    password: string;
  };
  delivery: {
    method: 'delivery' | 'pickup';
    address: string;
    city: string;
    postcode: string;
    pickupPoint: string;
    notes: string;
  };
  payment: {
    cardNumber: string;
    expiry: string;
    cvv: string;
    nameOnCard: string;
  };
};

const steps = [
  { id: 1, label: 'Contact' },
  { id: 2, label: 'Delivery' },
  { id: 3, label: 'Review' },
  { id: 4, label: 'Payment' },
];

const cartItems = [
  {
    name: 'Eco Premium Briquettes',
    bundle: '10kg Standard',
    qty: 2,
    unitPrice: 13000,
  },
];

export default function CheckoutFlow() {
  const [step, setStep] = useState(1);
  const [orderNumber, setOrderNumber] = useState('');
  const [data, setData] = useState<CheckoutData>({
    contact: {
      email: '',
      firstName: '',
      lastName: '',
      phone: '',
      createAccount: false,
      password: '',
    },
    delivery: {
      method: 'delivery',
      address: '',
      city: '',
      postcode: '',
      pickupPoint: '',
      notes: '',
    },
    payment: {
      cardNumber: '',
      expiry: '',
      cvv: '',
      nameOnCard: '',
    },
  });

  const subtotal = cartItems.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const deliveryFee = data.delivery.method === 'pickup' ? 0 : subtotal >= 144000 ? 0 : 18000;
  const total = subtotal + deliveryFee;

  const updateData = (section: keyof CheckoutData, values: Partial<CheckoutData[keyof CheckoutData]>) => {
    setData((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...values },
    }));
  };

  const handleConfirm = () => {
    const num = 'BRQ-' + Math.floor(100000 + Math.random() * 900000).toString();
    setOrderNumber(num);
    setStep(5);
  };

  if (step === 5) {
    return <ConfirmationStep orderNumber={orderNumber} email={data.contact.email} total={total} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Checkout Header */}
      <div className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-20 z-30">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <AppLogo size={28} src="/assets/images/20250913_1740_3D_Logo_on_Glass_remix_01k51r664mey8skrpbgbqmysav-1778828593356.png" />
              <span className="font-display text-base text-foreground">Eco Global Energies</span>
            </div>
            <Link href="/product" className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              <Icon name="ArrowLeftIcon" size={13} />
              Back to shop
            </Link>
          </div>

          {/* Step Indicator */}
          <div className="step-indicator">
            {steps.map((s, i) => (
              <React.Fragment key={s.id}>
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`step-dot ${
                      step === s.id ? 'active' : step > s.id ? 'completed' : 'inactive'
                    }`}
                  >
                    {step > s.id ? (
                      <Icon name="CheckIcon" size={12} />
                    ) : (
                      <span>{s.id}</span>
                    )}
                  </div>
                  <span className={`text-xs font-medium hidden sm:block ${
                    step >= s.id ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {s.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`step-line mb-4 ${step > s.id ? 'completed' : ''}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form area */}
          <div className="lg:col-span-3">
            {step === 1 && (
              <ContactStep
                data={data.contact}
                onChange={(v) => updateData('contact', v)}
                onNext={() => setStep(2)}
              />
            )}
            {step === 2 && (
              <DeliveryStep
                data={data.delivery}
                onChange={(v) => updateData('delivery', v)}
                onNext={() => setStep(3)}
                onBack={() => setStep(1)}
              />
            )}
            {step === 3 && (
              <ReviewStep
                data={data}
                cartItems={cartItems}
                subtotal={subtotal}
                deliveryFee={deliveryFee}
                total={total}
                onNext={() => setStep(4)}
                onBack={() => setStep(2)}
              />
            )}
            {step === 4 && (
              <PaymentStep
                data={data.payment}
                onChange={(v) => updateData('payment', v)}
                total={total}
                onConfirm={handleConfirm}
                onBack={() => setStep(3)}
              />
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="checkout-card sticky top-44">
              <h3 className="font-display text-xl text-foreground mb-5">Order Summary</h3>
              <div className="flex flex-col gap-4 mb-5">
                {cartItems.map((item) => (
                  <div key={item.name} className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0">
                      <Icon name="CubeIcon" size={20} className="text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-foreground truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.bundle} × {item.qty}</p>
                    </div>
                    <span className="text-sm font-bold text-foreground shrink-0">
                      UGX {(item.unitPrice * item.qty).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 flex flex-col gap-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">UGX {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className={`font-medium ${deliveryFee === 0 ? 'text-primary' : 'text-foreground'}`}>
                    {deliveryFee === 0 ? 'Free' : `UGX ${deliveryFee.toLocaleString()}`}
                  </span>
                </div>
                {deliveryFee === 0 && subtotal < 144000 && data.delivery.method === 'pickup' && (
                  <p className="text-xs text-primary">Free collection selected</p>
                )}
                {deliveryFee === 0 && subtotal >= 144000 && (
                  <p className="text-xs text-primary">Free delivery on orders over UGX 144,000</p>
                )}
                <div className="flex justify-between text-base font-bold pt-2 border-t border-border mt-1">
                  <span className="text-foreground">Total</span>
                  <span className="font-display text-2xl text-foreground">UGX {total.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                {[
                  { icon: 'LockClosedIcon', text: 'Secure 256-bit SSL checkout' },
                  { icon: 'ArrowPathIcon', text: '30-day returns on unused bags' },
                  { icon: 'TruckIcon', text: 'Local delivery or free collection' },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon name={item.icon as 'LockClosedIcon'} size={13} className="text-primary shrink-0" />
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}