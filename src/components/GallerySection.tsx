import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { SectionHeading } from './common/SectionHeading';

export function GallerySection() {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'previous' | 'next'>('next');
  const swipedRef = useRef(false);
  const photos = weddingConfig.gallery;

  useEffect(() => {
    photos.forEach((photo) => {
      const image = new Image();
      image.src = photo.url;
    });
  }, [photos]);

  const handleTouchEnd = (touchEndX: number) => {
    if (touchStartX === null) return;
    const distance = touchStartX - touchEndX;
    if (Math.abs(distance) < 45) {
      swipedRef.current = false;
      setDragOffset(0);
      return;
    }
    swipedRef.current = true;
    const movingToNext = distance > 0;
    if (
      (movingToNext && galleryIndex < photos.length - 1) ||
      (!movingToNext && galleryIndex > 0)
    ) {
      setSlideDirection(movingToNext ? 'next' : 'previous');
      setGalleryIndex((current) =>
        movingToNext
          ? Math.min(photos.length - 1, current + 1)
          : Math.max(0, current - 1),
      );
      setDragOffset(0);
    } else {
      setDragOffset(0);
    }
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, photos.length]);

  return (
    <section id="gallery" className="bg-silk-pattern py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Album Kỷ Niệm"
          title="Khoảnh Khắc Hạnh Phúc"
          subtitle="Lưu giữ những ánh nhìn và nụ cười rạng rỡ nhất trước ngày chung đôi."
        />

        <div className="relative sm:hidden">
          <motion.div
            key={photos[galleryIndex].id}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') setActiveIndex(galleryIndex);
            }}
            onClick={() => {
              if (!swipedRef.current) setActiveIndex(galleryIndex);
              swipedRef.current = false;
            }}
            onTouchStart={(event) => {
              setTouchStartX(event.touches[0].clientX);
              setDragOffset(0);
            }}
            onTouchMove={(event) => {
              if (touchStartX !== null) {
                setDragOffset(event.touches[0].clientX - touchStartX);
              }
            }}
            onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
            initial={{
              x: slideDirection === 'next' ? 44 : -44,
              opacity: 0,
              scale: 0.985,
            }}
            animate={{ x: dragOffset, opacity: 1, scale: 1 }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="group relative mx-auto touch-pan-y aspect-[3/4] w-[78vw] max-w-[360px] overflow-hidden rounded-3xl border border-primary-600/12 bg-white shadow-sm cursor-pointer select-none sm:w-[42vw] sm:max-w-[420px]"
          >
            {galleryIndex > 0 && (
              <img
                src={photos[galleryIndex - 1].url}
                alt=""
                aria-hidden="true"
                className="absolute top-0 right-full mr-3 h-full w-full object-cover object-top"
                loading="eager"
              />
            )}
            <img
              src={photos[galleryIndex].url}
              alt={photos[galleryIndex].caption}
              className="h-full w-full object-cover object-top"
              loading="eager"
            />
            {galleryIndex < photos.length - 1 && (
              <img
                src={photos[galleryIndex + 1].url}
                alt=""
                aria-hidden="true"
                className="absolute top-0 left-full ml-3 h-full w-full object-cover object-top"
                loading="eager"
              />
            )}
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary-950/70 via-transparent to-transparent p-4 opacity-100 sm:opacity-0 sm:transition sm:duration-300 sm:group-hover:opacity-100">
              <div className="flex w-full items-center justify-between gap-2 text-left text-xs text-surface-50">
                <span className="line-clamp-2 font-medium">{photos[galleryIndex].caption}</span>
                <Expand className="h-4 w-4 shrink-0 text-accent-400" />
              </div>
            </div>
          </motion.div>

          <div className="mt-3 flex justify-center gap-1.5" aria-label={`Ảnh ${galleryIndex + 1} trên ${photos.length}`}>
            {photos.map((photo, idx) => (
              <span
                key={photo.id}
                className={`h-1.5 rounded-full transition-all ${
                  idx === galleryIndex ? 'w-5 bg-primary-600' : 'w-1.5 bg-primary-300'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="hidden grid-cols-2 gap-4 sm:grid md:grid-cols-3 md:gap-5">
          {photos.map((photo, idx) => {
            const spanClass =
              photo.span === 'wide'
                ? 'col-span-2 aspect-[16/9]'
                : photo.span === 'tall'
                  ? 'row-span-2 aspect-[3/4] md:aspect-auto'
                  : 'aspect-square';

            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`group relative overflow-hidden rounded-3xl border border-primary-600/12 bg-white shadow-sm cursor-pointer ${spanClass}`}
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary-950/70 via-transparent to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100">
                  <div className="flex w-full items-center justify-between gap-2 text-left text-xs text-surface-50">
                    <span className="line-clamp-2 font-medium">{photo.caption}</span>
                    <Expand className="h-4 w-4 shrink-0 text-accent-400" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox xem ảnh phóng to */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Đóng ảnh"
              className="absolute top-5 right-5 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-primary-600 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
              }}
              aria-label="Ảnh trước"
              className="absolute left-3 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-primary-600 sm:left-6 cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={photos[activeIndex].id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl bg-primary-950 shadow-2xl"
            >
              <img
                src={photos[activeIndex].url}
                alt={photos[activeIndex].caption}
                className="max-h-[75vh] w-full object-contain"
              />
              <div className="flex items-center justify-between px-5 py-3 text-xs text-surface-200 sm:text-sm">
                <span>{photos[activeIndex].caption}</span>
                <span className="text-accent-400">
                  {activeIndex + 1} / {photos.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % photos.length);
              }}
              aria-label="Ảnh tiếp theo"
              className="absolute right-3 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-primary-600 sm:right-6 cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
