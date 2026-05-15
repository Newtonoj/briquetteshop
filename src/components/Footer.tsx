import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          {/* Left: Logo + tagline */}
          <div className="flex flex-col gap-4 max-w-xs">
            <div className="flex items-center gap-2.5">
              <AppLogo size={32} src="/assets/images/20250913_1740_3D_Logo_on_Glass_remix_01k51r664mey8skrpbgbqmysav-1778828593356.png" />
              <span className="font-display text-lg text-foreground">Eco Global Energies</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sustainably sourced Eco Premium Briquettes for homes and businesses. Burns longer. Burns cleaner.
            </p>
            <div className="flex items-center gap-3 mt-1">
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-all"
                aria-label="Instagram"
              >
                <Icon name="PhotoIcon" size={15} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-all"
                aria-label="Facebook"
              >
                <Icon name="GlobeAltIcon" size={15} />
              </a>
              <a
                href="mailto:hello@ecoglobalenergies.com"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-all"
                aria-label="Email"
              >
                <Icon name="EnvelopeIcon" size={15} />
              </a>
            </div>
          </div>

          {/* Right: Links */}
          <div className="flex flex-wrap gap-x-16 gap-y-8">
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-3">
                <Link href="/product" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Shop Briquettes
                </Link>
                <Link href="/product#bulk" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Bulk Orders
                </Link>
                <Link href="/checkout" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Checkout
                </Link>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/#delivery" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Delivery Info
              </Link>
              <Link href="/#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                About Us
              </Link>
              <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-muted-foreground">© 2026 Eco Global Energies Ltd. All rights reserved.</p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Icon name="LeafIcon" size={13} className="text-primary" />
            Certified sustainable sourcing
          </div>
        </div>
      </div>
    </footer>
  );
}