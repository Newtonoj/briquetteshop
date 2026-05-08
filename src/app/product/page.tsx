import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductGallery from '@/app/product/components/ProductGallery';
import ProductInfo from '@/app/product/components/ProductInfo';
import ReviewsSection from '@/app/product/components/ReviewsSection';
import RelatedProducts from '@/app/product/components/RelatedProducts';

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        {/* Product Detail */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <ProductGallery />
            <ProductInfo />
          </div>
        </section>

        <ReviewsSection />
        <RelatedProducts />
      </div>
      <Footer />
    </main>
  );
}