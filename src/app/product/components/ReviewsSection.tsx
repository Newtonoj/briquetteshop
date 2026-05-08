'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const reviews = [
{
  id: 1,
  name: 'Margaret Thornton',
  date: '14/03/2026',
  stars: 5,
  title: 'Best fuel I\'ve used in years',
  body: 'Switched from logs two winters ago and haven\'t looked back. They light easily, burn consistently, and the ash is minimal. My living room stays warm all evening on just 4–5 briquettes.',
  verified: true,
  bundle: '20kg Bundle', avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12f46b4fd-1763297574350.png", avatarAlt: 'Smiling middle-aged woman with warm natural lighting, professional headshot',
  helpful: 24
},
{
  id: 2,
  name: 'James Okafor', date: '02/04/2026', stars: 5, title: 'Perfect for our pizza oven', body: 'We use these in our restaurant pizza oven. Consistent heat output, very little smoke, and the trade pallet pricing is competitive. Delivery was spot on — called 30 minutes ahead.',
  verified: true,
  bundle: '500kg Pallet', avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bce5c231-1772182221732.png", avatarAlt: 'Professional male chef with confident expression, clean background',
  helpful: 18
},
{
  id: 3,
  name: 'Priya Nair', date: '28/03/2026', stars: 4, title: 'Very good, minor packaging issue', body: 'The briquettes themselves are excellent — burn time is noticeably longer than the supermarket bags I was using before. One bag had a small tear on arrival but the team sorted a replacement same day.',
  verified: true,
  bundle: '10kg Standard', avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_12d00e908-1772206554742.png", avatarAlt: 'Young woman with dark hair smiling, bright natural background',
  helpful: 11
},
{
  id: 4,
  name: 'Tom Whitfield', date: '19/04/2026', stars: 5, title: 'Converted the whole street', body: 'Tried the taster pack first — ordered the 40kg bulk box the next week. Told my neighbours and now we bulk-order together. Great product and genuinely friendly service.',
  verified: true,
  bundle: '40kg Bulk Box', avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d1d3c0e1-1772408040060.png", avatarAlt: 'Friendly middle-aged man smiling outdoors, casual attire',
  helpful: 31
}];


const ratingDistribution = [
{ stars: 5, count: 102, pct: 80 },
{ stars: 4, count: 18, pct: 14 },
{ stars: 3, count: 5, pct: 4 },
{ stars: 2, count: 2, pct: 1.5 },
{ stars: 1, count: 1, pct: 0.5 }];


export default function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? reviews : reviews.slice(0, 2);

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 border-t border-border">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Summary */}
        <div>
          <h2 className="font-display text-3xl text-foreground mb-6">Customer Reviews</h2>
          {/* Overall */}
          <div className="flex items-end gap-4 mb-6">
            <span className="font-display text-6xl text-foreground">4.9</span>
            <div className="pb-2">
              <div className="flex gap-0.5 mb-1">
                {Array.from({ length: 5 }).map((_, i) =>
                <Icon key={i} name="StarIcon" size={16} className="text-accent" variant="solid" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">128 verified reviews</p>
            </div>
          </div>
          {/* Distribution bars */}
          <div className="flex flex-col gap-2">
            {ratingDistribution.map((row) =>
            <div key={row.stars} className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground w-4 shrink-0">{row.stars}</span>
                <Icon name="StarIcon" size={11} className="text-accent shrink-0" variant="solid" />
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${row.pct}%` }} />
                
                </div>
                <span className="text-xs text-muted-foreground w-6 text-right">{row.count}</span>
              </div>
            )}
          </div>

          {/* Write review CTA */}
          <button className="btn-outline-dark mt-8 w-full justify-center text-sm py-3">
            <Icon name="PencilSquareIcon" size={15} />
            Write a Review
          </button>
        </div>

        {/* Right: Review list */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {displayed.map((review) =>
          <div key={review.id} className="border border-border rounded-2xl p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                    <AppImage
                    src={review.avatar}
                    alt={review.avatarAlt}
                    width={40}
                    height={40}
                    className="object-cover w-full h-full" />
                  
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{review.name}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                      {review.verified &&
                    <span className="flex items-center gap-1 text-xs text-primary font-medium">
                          <Icon name="CheckBadgeIcon" size={12} variant="solid" />
                          Verified
                        </span>
                    }
                    </div>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full shrink-0">
                  {review.bundle}
                </span>
              </div>

              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: 5 }).map((_, i) =>
              <Icon
                key={i}
                name="StarIcon"
                size={13}
                className={i < review.stars ? 'text-accent' : 'text-muted'}
                variant={i < review.stars ? 'solid' : 'outline'} />

              )}
              </div>
              <p className="text-sm font-bold text-foreground mb-2">{review.title}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{review.body}</p>

              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border">
                <span className="text-xs text-muted-foreground">Helpful?</span>
                <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-2.5 py-1 rounded-full border border-border hover:border-foreground">
                  <Icon name="HandThumbUpIcon" size={12} />
                  Yes ({review.helpful})
                </button>
              </div>
            </div>
          )}

          {reviews.length > 2 &&
          <button
            onClick={() => setShowAll(!showAll)}
            className="btn-outline-dark self-center text-sm px-8 py-3">
            
              {showAll ? 'Show fewer reviews' : `Show all ${reviews.length} reviews`}
              <Icon name={showAll ? 'ChevronUpIcon' : 'ChevronDownIcon'} size={15} />
            </button>
          }
        </div>
      </div>
    </section>);

}