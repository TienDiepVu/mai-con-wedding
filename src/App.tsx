import { useEffect, useMemo, useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { weddingConfig } from './config/weddingConfig';
import { ambientMusicBox } from './utils/musicBox';
import { EnvelopeGate } from './components/EnvelopeGate';
import { FloatingControls } from './components/FloatingControls';
import { HeroSection } from './components/HeroSection';
import { CoupleSection } from './components/CoupleSection';
import { CountdownSection } from './components/CountdownSection';
import { LoveStorySection } from './components/LoveStorySection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { RsvpSection } from './components/RsvpSection';
import { GuestbookSection } from './components/GuestbookSection';
import { GiftModal } from './components/GiftModal';
import { DoubleHappinessIcon } from './components/common/DoubleHappinessIcon';

function getGuestNameFromUrl(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  return params.get('guest')?.trim() || '';
}

function resolveMusicUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('/')) {
    return trimmed;
  }
  return `/${trimmed}`;
}

export function App() {
  const guestName = useMemo(() => getGuestNameFromUrl(), []);
  const musicSrc = useMemo(() => resolveMusicUrl(weddingConfig.musicUrl), []);
  const musicEnabled = weddingConfig.musicEnabled;
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusic = async () => {
    if (!musicEnabled) return;

    if (musicSrc && !audioFailed && audioRef.current) {
      try {
        await audioRef.current.play();
        ambientMusicBox.stop();
        setIsPlayingMusic(true);
        return;
      } catch (err) {
        // Nếu bị người dùng bấm dừng giữa chừng (AbortError), không chuyển sang nhạc fallback
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        // Chỉ fallback nếu file nhạc không phát được
      }
    }
    ambientMusicBox.start();
    setIsPlayingMusic(true);
  };

  const stopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    ambientMusicBox.stop();
    setIsPlayingMusic(false);
  };

  const handleOpenEnvelope = () => {
    setIsCardOpen(true);
  };

  const handleToggleMusic = () => {
    if (isPlayingMusic) {
      stopMusic();
    } else {
      void startMusic();
    }
  };

  useEffect(() => {
    return () => {
      ambientMusicBox.stop();
    };
  }, []);

  return (
    <div className="min-h-screen bg-surface-50 text-ink-900 pb-20 sm:pb-0">
      {musicEnabled && musicSrc && (
        <audio
          ref={audioRef}
          src={musicSrc}
          loop
          preload="auto"
          onPlay={() => setIsPlayingMusic(true)}
          onPause={() => setIsPlayingMusic(false)}
          onEnded={() => setIsPlayingMusic(false)}
          onError={() => setAudioFailed(true)}
        />
      )}

      <EnvelopeGate
        guestName={guestName}
        isOpen={isCardOpen}
        onStartMusic={() => void startMusic()}
        onOpen={handleOpenEnvelope}
      />

      {isCardOpen && (
        <FloatingControls
          isPlayingMusic={isPlayingMusic}
          musicEnabled={musicEnabled}
          isGiftModalOpen={isGiftModalOpen}
          onToggleMusic={handleToggleMusic}
          onOpenGiftModal={() => setIsGiftModalOpen(true)}
        />
      )}

      <main>
        <HeroSection guestName={guestName} />
        <CoupleSection />
        <CountdownSection />
        <LoveStorySection />
        <EventsSection />
        <GallerySection />
        <RsvpSection initialGuestName={guestName} />
        <GuestbookSection initialGuestName={guestName} />

        {/* Banner lời mời gửi quà mừng cưới */}
        <section className="bg-frosted-rose py-14 text-center">
          <div className="mx-auto max-w-xl px-5">
            <DoubleHappinessIcon
              className="mx-auto h-11 w-11 text-primary-600"
              variant="seal"
            />
            <h2 className="mt-4 font-display text-3xl font-semibold text-ink-900">
              Gửi Quà Mừng Cưới
            </h2>
            <motion.button
              type="button"
              onClick={() => setIsGiftModalOpen(true)}
              aria-label="Mở hộp quà mừng cưới"
              initial="rest"
              whileHover="hover"
              whileFocus="hover"
              whileTap={{ scale: 0.96 }}
              className="mt-8 inline-flex cursor-pointer flex-col items-center gap-4 rounded-3xl px-8 py-4 text-primary-700 outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-4"
            >
              <motion.span
                variants={{ rest: { y: 0 }, hover: { y: -5 } }}
                transition={{ type: 'spring', stiffness: 280, damping: 16 }}
                aria-hidden="true"
                className="relative block h-32 w-36"
              >
                  <span className="gift-mini-box gift-mini--one z-30" />
                  <span className="gift-mini-box gift-mini--two z-30" />
                  <span className="gift-mini-box gift-mini--three z-30" />
                  <span className="gift-mini-box gift-mini--four z-30" />
                  <span className="gift-mini-box gift-mini--five z-30" />
                  <span className="gift-mini-box gift-mini--six z-30" />
                <span className="gift-box-body absolute inset-x-2 top-12 h-[4.5rem] overflow-hidden rounded-b-xl border border-primary-700/25 shadow-xl">
                  <span className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-accent-400 shadow-sm" />
                </span>
                <motion.span
                  variants={{
                    rest: { y: 0, rotate: 0 },
                    hover: { x: 8, y: -20, rotate: 12 },
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 15 }}
                  className="gift-box-lid absolute top-7 left-0 z-10 h-7 w-36 rounded-lg border border-primary-700/25 shadow-md"
                >
                  <span className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-accent-400" />
                </motion.span>
                <span className="absolute top-1 left-1/2 z-20 flex -translate-x-1/2 items-end gap-0.5">
                  <span className="h-5 w-7 -rotate-[28deg] rounded-full border-2 border-accent-600 bg-accent-400" />
                  <span className="h-5 w-7 rotate-[28deg] rounded-full border-2 border-accent-600 bg-accent-400" />
                  <span className="absolute bottom-[-2px] left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border border-accent-600 bg-accent-500" />
                </span>
              </motion.span>
              <span className="text-sm font-bold tracking-wide">Chạm để mở hộp quà</span>
            </motion.button>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-500">
              Cảm ơn quý khách đã dành thời gian đến chung vui cùng gia đình chúng tôi. Kính chúc mọi người thật nhiều sức khỏe và hạnh phúc!
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-primary-950 py-12 pb-24 text-center text-surface-200 sm:pb-14">
        <div className="mx-auto max-w-4xl px-5">
          <DoubleHappinessIcon className="mx-auto h-9 w-9 text-accent-400" />
          <p className="mt-4 font-script text-3xl text-accent-400">
            Thank You!
          </p>
          <p className="mt-2 font-script text-3xl text-primary-200">
            {weddingConfig.coupleHeadline}
          </p>
          <p className="mt-1 text-xs tracking-[0.2em] text-surface-200/70 uppercase">
            {weddingConfig.weddingDateDisplay}
          </p>
          <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-surface-200/60">
            <span>Made with</span>
            <Heart className="h-3.5 w-3.5 fill-primary-400 text-primary-400" />
            <span>for our Big Day</span>
          </p>
        </div>
      </footer>

      <GiftModal
        isOpen={isGiftModalOpen}
        onClose={() => setIsGiftModalOpen(false)}
      />
    </div>
  );
}

export default App;
