import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import { DoubleHappinessIcon } from './common/DoubleHappinessIcon';
import { weddingConfig } from '../config/weddingConfig';

interface EnvelopeGateProps {
  guestName: string;
  isOpen: boolean;
  onStartMusic: () => void;
  onOpen: () => void;
}

export function EnvelopeGate({
  guestName,
  isOpen,
  onStartMusic,
  onOpen,
}: EnvelopeGateProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);

    // Kích hoạt phát nhạc ngay trong sự kiện click để trình duyệt không chặn autoplay
    onStartMusic();

    // Pháo giấy nhẹ tông đỏ chữ Hỉ & vàng champagne
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.55 },
      colors: ['#B91C1C', '#E11D48', '#D4AF37', '#FFFDF9'],
    });

    // Đợi cánh cửa tách ra một nhịp trước khi nhả giao diện chính
    window.setTimeout(() => {
      onOpen();
    }, 850);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="envelope-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
          className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-crimson-950 ${
            opening ? 'pointer-events-none' : ''
          }`}
        >
          {/* Hai cánh thiệp tách đôi */}
          <motion.div
            animate={opening ? { x: '-102%' } : { x: '0%' }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-crimson-velvet border-r border-gold-500/30 shadow-2xl"
          />
          <motion.div
            animate={opening ? { x: '102%' } : { x: '0%' }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-crimson-velvet border-l border-gold-500/30 shadow-2xl"
          />

          {/* Khung viền vàng mảnh trang trí */}
          <motion.div
            animate={opening ? { opacity: 0, scale: 1.06 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 mx-4 flex w-full max-w-md flex-col items-center rounded-3xl border border-gold-500/40 bg-crimson-900/75 px-7 py-10 text-center text-ivory-50 shadow-[0_25px_80px_rgba(0,0,0,0.55)] backdrop-blur-md"
          >
            <div className="mb-3 flex items-center gap-2 text-xs font-medium tracking-[0.28em] text-gold-400 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Thiệp Mời Thành Hôn</span>
              <Sparkles className="h-3.5 w-3.5" />
            </div>

            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="my-4 flex h-24 w-24 items-center justify-center rounded-full border border-gold-500/60 bg-crimson-950/60 shadow-inner"
            >
              <DoubleHappinessIcon className="h-14 w-14 text-gold-400" variant="plain" />
            </motion.div>

            <h1 className="font-display text-4xl font-semibold tracking-wide text-ivory-50 sm:text-5xl">
              {weddingConfig.coupleHeadline}
            </h1>
            <p className="mt-2 text-sm tracking-[0.25em] text-gold-400/90">
              {weddingConfig.weddingDateDisplay}
            </p>

            <div className="my-6 w-full border-t border-gold-500/25 pt-5">
              <p className="text-xs tracking-[0.18em] text-ivory-200/80 uppercase">
                Trân trọng kính mời
              </p>
              <p className="mt-1.5 font-script text-3xl text-gold-400">
                {guestName || 'Quý Khách & Gia Đình'}
              </p>
            </div>

            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 px-8 py-3.5 text-sm font-bold tracking-wider text-crimson-950 uppercase shadow-lg shadow-black/30 transition hover:brightness-105 cursor-pointer"
            >
              <Heart className="h-4 w-4 fill-crimson-700 text-crimson-700 transition-transform group-hover:scale-110" />
              <span>Mở Thiệp Cưới</span>
            </motion.button>

            <p className="mt-4 text-[11px] text-ivory-200/60">
              Chạm để mở thiệp và thưởng thức giai điệu hạnh phúc
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
