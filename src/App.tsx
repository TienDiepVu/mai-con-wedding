import { useEffect, useMemo, useRef, useState } from 'react';
import { Gift, Heart } from 'lucide-react';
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
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusic = async () => {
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
    <div className="min-h-screen bg-ivory-50 text-[#2B1B1B] pb-20 sm:pb-0">
      {musicSrc && (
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
        <section className="bg-ivory-100/90 py-14 text-center">
          <div className="mx-auto max-w-xl px-5">
            <DoubleHappinessIcon
              className="mx-auto h-11 w-11 text-crimson-600"
              variant="seal"
            />
            <h2 className="mt-4 font-display text-3xl font-semibold text-[#2B1B1B]">
              Gửi Quà Mừng Cưới
            </h2>
            <p className="mt-2 text-sm text-[#6B4F4F]">
              Nếu bạn ở xa không thể tham dự trực tiếp, có thể gửi lời chúc phúc hoặc quà mừng tới đôi uyên ương tại đây.
            </p>
            <button
              type="button"
              onClick={() => setIsGiftModalOpen(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-crimson-600 px-7 py-3 text-xs font-bold tracking-wider text-ivory-50 uppercase shadow-lg transition hover:bg-crimson-700 cursor-pointer"
            >
              <Gift className="h-4 w-4 text-gold-400" />
              <span>Mở Hộp Mừng Cưới (VietQR)</span>
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-crimson-950 py-12 pb-24 text-center text-ivory-200 sm:pb-14">
        <div className="mx-auto max-w-4xl px-5">
          <DoubleHappinessIcon className="mx-auto h-9 w-9 text-gold-400" />
          <p className="mt-4 font-script text-3xl text-gold-400">
            Thank You!
          </p>
          <p className="mt-2 font-display text-xl text-ivory-50">
            {weddingConfig.coupleHeadline}
          </p>
          <p className="mt-1 text-xs tracking-[0.2em] text-ivory-200/70 uppercase">
            {weddingConfig.weddingDateDisplay}
          </p>
          <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-ivory-200/60">
            <span>Made with</span>
            <Heart className="h-3.5 w-3.5 fill-crimson-500 text-crimson-500" />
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
