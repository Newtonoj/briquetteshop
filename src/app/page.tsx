import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import WhyBriquettesSection from '@/app/components/WhyBriquettesSection';
import ProductShowcase from '@/app/components/ProductShowcase';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import DeliverySection from '@/app/components/DeliverySection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <WhyBriquettesSection />
      <ProductShowcase />
      <TestimonialsSection />
      <DeliverySection />
      <Footer />
    </main>
  );
}