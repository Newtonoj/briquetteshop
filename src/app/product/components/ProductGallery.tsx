'use client';

import React, { useState, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const images = [
{
  src: "https://images.unsplash.com/photo-1708180841204-db34dc5c00af",
  alt: 'Premium hardwood briquettes stacked neatly, warm amber tones, natural compressed wood texture, close-up detail',
  thumb: "https://images.unsplash.com/photo-1708180841204-db34dc5c00af"
},
{
  src: "https://images.unsplash.com/photo-1623690976118-2474169ffff2",
  alt: 'Sunlit forest with tall trees, natural sustainable wood source, bright green canopy, dappled light',
  thumb: "https://images.unsplash.com/photo-1623690976118-2474169ffff2"
},
{
  src: "https://images.unsplash.com/photo-1697250487701-5121cacd6e4c",
  alt: 'Forest pathway through green trees, natural woodland environment, warm golden morning light',
  thumb: "https://images.unsplash.com/photo-1697250487701-5121cacd6e4c"
},
{
  src: "https://images.unsplash.com/photo-1729438926804-c435d9fd4b64",
  alt: 'Dense green forest canopy from below, sustainable sourcing environment, rich deep green tones',
  thumb: "https://images.unsplash.com/photo-1729438926804-c435d9fd4b64"
}];


export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * 100;
    const y = (e.clientY - rect.top) / rect.height * 100;
    setZoomPos({ x, y });
  };

  const handleClick = () => {
    setZoomed(!zoomed);
    if (!zoomed) setZoomPos({ x: 50, y: 50 });
  };

  const prev = () => setActiveIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveIndex((i) => (i + 1) % images.length);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div
        ref={containerRef}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => zoomed && setZoomed(false)}
        className={`relative rounded-3xl overflow-hidden bg-muted aspect-square select-none ${
        zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`
        }>
        
        <div
          className="w-full h-full transition-transform duration-300"
          style={{
            transform: zoomed ? `scale(2)` : 'scale(1)',
            transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
          }}>
          
          <AppImage
            src={images[activeIndex].src}
            alt={images[activeIndex].alt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw" />
          
        </div>

        {/* Zoom hint */}
        {!zoomed &&
        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-foreground/60 backdrop-blur-sm text-white/90 px-3 py-1.5 rounded-full text-xs font-medium">
            <Icon name="MagnifyingGlassIcon" size={13} />
            Click to zoom
          </div>
        }

        {/* Nav arrows */}
        <button
          onClick={(e) => {e.stopPropagation();prev();}}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center border border-border hover:bg-background transition-colors"
          aria-label="Previous image">
          
          <Icon name="ChevronLeftIcon" size={18} className="text-foreground" />
        </button>
        <button
          onClick={(e) => {e.stopPropagation();next();}}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center border border-border hover:bg-background transition-colors"
          aria-label="Next image">
          
          <Icon name="ChevronRightIcon" size={18} className="text-foreground" />
        </button>

        {/* Index dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) =>
          <button
            key={i}
            onClick={(e) => {e.stopPropagation();setActiveIndex(i);}}
            className={`rounded-full transition-all ${
            i === activeIndex ? 'w-5 h-2 bg-white' : 'w-2 h-2 bg-white/50'}`
            }
            aria-label={`View image ${i + 1}`} />

          )}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-3">
        {images.map((img, i) =>
        <button
          key={i}
          onClick={() => {setActiveIndex(i);setZoomed(false);}}
          className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
          i === activeIndex ?
          'border-primary shadow-md' :
          'border-border hover:border-primary/40'}`
          }
          aria-label={`View image ${i + 1}`}>
          
            <AppImage
            src={img.thumb}
            alt={img.alt}
            fill
            className="object-cover"
            sizes="80px" />
          
          </button>
        )}
      </div>
    </div>);

}