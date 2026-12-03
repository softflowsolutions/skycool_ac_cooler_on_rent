'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BANNERS, BANNER_AUTOPLAY_MS } from '@/lib/banners';
import { cn } from '@/lib/utils';

export function BannerCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setCurrent((p) => (p + 1) % BANNERS.length);
    }, BANNER_AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const goPrev = () => {
    setCurrent((p) => (p - 1 + BANNERS.length) % BANNERS.length);
  };

  const goNext = () => {
    setCurrent((p) => (p + 1) % BANNERS.length);
  };

  return (
    <section className="container-app pt-3 sm:pt-4">
      <div
        className="group relative aspect-[20/7] w-full rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {BANNERS.map((b, idx) => {
          const isActive = idx === current;
          const img = (
            <Image
              src={b.image}
              alt={b.title ?? 'Promotional banner'}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-contain"
              loading={idx === 0 ? 'eager' : 'lazy'}
              priority={idx === 0}
            />
          );

          return (
            <div
              key={b.id}
              className={cn(
                'absolute inset-0 transition-opacity duration-700',
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              )}
              aria-hidden={!isActive}
            >
              {b.ctaLink ? (
                <Link
                  href={b.ctaLink}
                  tabIndex={isActive ? 0 : -1}
                  className="block relative w-full h-full"
                  aria-label={b.title ?? 'View offer'}
                >
                  {img}
                </Link>
              ) : (
                img
              )}
            </div>
          );
        })}

        {/* Previous / Next Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous banner"
          className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/85 hover:bg-white text-gray-800 shadow-md border border-gray-200 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next banner"
          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/85 hover:bg-white text-gray-800 shadow-md border border-gray-200 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-xs">
          {BANNERS.map((b, idx) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to banner ${idx + 1}: ${b.title ?? b.id}`}
              aria-current={idx === current ? 'true' : undefined}
              className={cn(
                'h-1.5 sm:h-2 rounded-full transition-all',
                idx === current
                  ? 'w-4 sm:w-5 bg-white'
                  : 'w-1.5 sm:w-2 bg-white/55 hover:bg-white/80'
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
