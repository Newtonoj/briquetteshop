'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Shop', href: '/product' },
    { label: 'Bulk Orders', href: '/product#bulk' },
    { label: 'Delivery', href: '/#delivery' },
    { label: 'About', href: '/#about' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <AppLogo size={36} src="/assets/images/20250913_1740_3D_Logo_on_Glass_remix_01k51r664mey8skrpbgbqmysav-1778828593356.png" />
            <span
              className={`font-display text-xl tracking-tight transition-colors ${
                scrolled ? 'text-foreground' : 'text-white'
              }`}
            >
              Eco Global Energies
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 px-5 py-2 bg-foreground/5 backdrop-blur-sm rounded-full border border-white/10">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-full transition-all ${
                  scrolled
                    ? 'text-foreground/70 hover:text-foreground hover:bg-muted'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link?.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/product"
              className={`hidden md:flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest transition-colors ${
                scrolled ? 'text-foreground/60 hover:text-foreground' : 'text-white/70 hover:text-white'
              }`}
            >
              <Icon name="UserIcon" size={16} />
              Account
            </Link>
            <Link href="/checkout" className="btn-primary text-xs px-5 py-2.5">
              <Icon name="ShoppingBagIcon" size={15} />
              Cart (0)
            </Link>
            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled ? 'text-foreground' : 'text-white'
              }`}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              <Icon name={mobileOpen ? 'XMarkIcon' : 'Bars3Icon'} size={22} />
            </button>
          </div>
        </div>
      </header>
      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-md flex flex-col pt-24 px-8 pb-10">
          <nav className="flex flex-col gap-2">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 text-2xl font-display text-foreground border-b border-border hover:text-primary transition-colors"
              >
                {link?.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/checkout"
              onClick={() => setMobileOpen(false)}
              className="btn-primary justify-center text-sm"
            >
              <Icon name="ShoppingBagIcon" size={17} />
              View Cart
            </Link>
            <Link
              href="/product"
              onClick={() => setMobileOpen(false)}
              className="btn-outline-dark justify-center text-sm"
            >
              <Icon name="UserIcon" size={17} />
              My Account
            </Link>
          </div>
        </div>
      )}
    </>
  );
}