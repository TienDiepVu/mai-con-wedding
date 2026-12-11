import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { SectionHeading } from './common/SectionHeading';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = weddingConfig.gallery;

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
    <section id="gallery" className="bg-silk-pattern py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Album Kỷ Niệm"
          title="Khoảnh Khắc Hạnh Phúc"
          subtitle="Lưu giữ những ánh nhìn và nụ cười rạng rỡ nhất trước ngày chung đôi."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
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
