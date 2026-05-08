'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const bundleOptions = [
  { id: '5kg', label: '5kg Taster', price: 32000, pricePerKg: 6400, tag: '' },
  { id: '10kg', label: '10kg Standard', price: 54000, pricePerKg: 5400, tag: 'Popular' },
  { id: '20kg', label: '20kg Bundle', price: 97000, pricePerKg: 4850, tag: 'Save 10%' },
  { id: '40kg', label: '40kg Bulk Box', price: 180000, pricePerKg: 4500, tag: 'Save 17%' },
  { id: '500kg', label: '500kg Pallet', price: 1800000, pricePerKg: 3600, tag: 'Trade' },
];

export default function ProductInfo() {
  const [selectedBundle, setSelectedBundle] = useState('10kg');
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const bundle = bundleOptions.find((b) => b.id === selectedBundle)!;
  const totalPrice = (bundle.price * quantity).toLocaleString();

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const features = [
    { icon: 'LeafIcon', text: 'FSC-certified sustainable wood' },
    { icon: 'FireIcon', text: 'Up to 2× longer burn than logs' },
    { icon: 'CloudIcon', text: '40% fewer emissions than coal' },
    { icon: 'CubeIcon', text: 'No additives, binders, or chemicals' },
  ];

  return (
    <div className="flex flex-col gap-7">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <Icon name="ChevronRightIcon" size={12} />
        <Link href="/product" className="hover:text-foreground transition-colors">Products</Link>
        <Icon name="ChevronRightIcon" size={12} />
        <span className="text-foreground font-medium">Premium Hardwood Briquettes</span>
      </nav>

      {/* Title + rating */}
      <div>
        <div className="flex items-start gap-3 flex-wrap mb-2">
          <span className="badge badge-eco">Eco-Certified</span>
          <span className="badge badge-new">In Stock</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl text-foreground leading-tight mt-3">
          Premium Hardwood Briquettes
        </h1>
        <div className="flex items-center gap-3 mt-3">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Icon key={i} name="StarIcon" size={15} className="text-accent" variant="solid" />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">4.9 (128 reviews)</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-base text-muted-foreground leading-relaxed">
        Made from 100% compressed hardwood sawdust — no bark, no fillers. Our briquettes deliver consistent, high-temperature heat with minimal ash and almost no smoke. Ideal for wood-burning stoves, open fireplaces, pizza ovens, and fire pits.
      </p>

      {/* Bundle Size Selector */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground mb-3">
          Select Bundle Size
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {bundleOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setSelectedBundle(opt.id)}
              className={`bundle-option relative ${selectedBundle === opt.id ? 'selected' : ''}`}
            >
              {opt.tag && (
                <span className="absolute -top-2 -right-1 badge badge-eco text-xs px-2 py-0.5">
                  {opt.tag}
                </span>
              )}
              <p className="text-sm font-bold text-foreground">{opt.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">UGX {opt.pricePerKg.toLocaleString()}/kg</p>
              <p className="text-base font-bold text-primary mt-1">UGX {opt.price.toLocaleString()}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground mb-3">
          Quantity
        </p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 border border-border rounded-full px-4 py-2">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="quantity-btn"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center text-base font-bold text-foreground">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="quantity-btn"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <span className="text-sm text-muted-foreground">
            {bundle.id === '500kg' ? 'Max 5 pallets per order' : 'Max 20 bags per order'}
          </span>
        </div>
      </div>

      {/* Total + Add to Cart */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between py-3 border-t border-border">
          <span className="text-sm font-medium text-muted-foreground">Total ({quantity} × {bundle.label})</span>
          <span className="font-display text-3xl text-foreground">UGX {totalPrice}</span>
        </div>

        <Link
          href="/checkout"
          onClick={handleAddToCart}
          className={`btn-primary justify-center text-sm py-4 ${addedToCart ? '!bg-primary/80' : ''}`}
        >
          {addedToCart ? (
            <>
              <Icon name="CheckIcon" size={17} />
              Added to Cart!
            </>
          ) : (
            <>
              <Icon name="ShoppingBagIcon" size={17} />
              Add to Cart — UGX {totalPrice}
            </>
          )}
        </Link>

        <button className="btn-outline-dark justify-center text-sm py-3.5">
          <Icon name="EnvelopeIcon" size={16} />
          Request a Bulk Quote
        </button>
      </div>

      {/* Features */}
      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
        {features.map((f) => (
          <div key={f.text} className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Icon name={f.icon as 'LeafIcon'} size={13} className="text-primary" />
            </div>
            <span className="text-xs text-muted-foreground leading-snug">{f.text}</span>
          </div>
        ))}
      </div>

      {/* Delivery note */}
      <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/60 border border-border">
        <Icon name="TruckIcon" size={18} className="text-primary shrink-0" />
        <div>
          <p className="text-sm font-bold text-foreground">Local delivery or free collection</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Bristol area only · Next-day delivery on orders before 2pm · Free collection available
          </p>
        </div>
      </div>
    </div>
  );
}