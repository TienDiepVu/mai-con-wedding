import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarHeart,
  Disc3,
  Gift,
  HeartHandshake,
  Images,
  MessageSquareHeart,
  Pause,
  Play,
} from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface FloatingControlsProps {
  isPlayingMusic: boolean;
  musicEnabled: boolean;
  isGiftModalOpen: boolean;
  onToggleMusic: () => void;
  onOpenGiftModal: () => void;
}

const navItems = [
  { id: 'couple', href: '#couple', label: 'Cặp đôi', icon: HeartHandshake },
  { id: 'events', href: '#events', label: 'Lịch trình', icon: CalendarHeart },
  { id: 'gallery', href: '#gallery', label: 'Album', icon: Images },
  { id: 'rsvp', href: '#rsvp', label: 'Tham dự', icon: MessageSquareHeart },
];

export function FloatingControls({
  isPlayingMusic,
  musicEnabled,
  isGiftModalOpen,
  onToggleMusic,
  onOpenGiftModal,
}: FloatingControlsProps) {
  const [activeSection, setActiveSection] = useState<string>('');
  const manualTargetRef = useRef<string | null>(null);
  const manualTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const clearManualLock = () => {
      manualTargetRef.current = null;
      if (manualTimerRef.current !== null) {
        window.clearTimeout(manualTimerRef.current);
        manualTimerRef.current = null;
      }
    };

    const updateActiveSection = () => {
      if (manualTargetRef.current !== null) {
        const lockedEl = document.getElementById(manualTargetRef.current);
        if (lockedEl && Math.abs(lockedEl.getBoundingClientRect().top) <= 24) {
          clearManualLock();
        } else {
          return;
        }
      }

      const threshold = window.innerHeight * 0.42;
      let current = '';

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('scrollend', clearManualLock, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('scrollend', clearManualLock);
      clearManualLock();
    };
  }, []);

  const handleScrollToSection = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    href: string,
  ) => {
    e.preventDefault();
    manualTargetRef.current = sectionId;
    if (manualTimerRef.current !== null) {
      window.clearTimeout(manualTimerRef.current);
    }
    manualTimerRef.current = window.setTimeout(() => {
      manualTargetRef.current = null;
      manualTimerRef.current = null;
    }, 900);

    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <>
      {/* Nút điều khiển nhạc nền góc trên phải */}
      {musicEnabled && (
        <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMusic}
            title={weddingConfig.musicTitle}
            className="group flex items-center gap-2.5 rounded-full border border-primary-600/20 bg-surface-50/90 px-3.5 py-2 text-xs font-semibold text-primary-800 shadow-lg backdrop-blur-md transition hover:border-primary-600/40 hover:bg-white cursor-pointer"
          >
            <motion.span
              animate={isPlayingMusic ? { rotate: 360 } : { rotate: 0 }}
              transition={
                isPlayingMusic
                  ? { repeat: Infinity, duration: 4, ease: 'linear' }
                  : { duration: 0.3 }
              }
              className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-600 text-surface-50"
            >
              <Disc3 className="h-4 w-4" />
            </motion.span>
            <span className="hidden max-w-[140px] truncate sm:inline">
              {isPlayingMusic ? 'Đang phát nhạc' : 'Bật nhạc nền'}
            </span>
            {isPlayingMusic ? (
              <Pause className="h-3.5 w-3.5 text-primary-600" />
            ) : (
              <Play className="h-3.5 w-3.5 text-primary-600" />
            )}
          </button>
        </div>
      )}

      {/* Thanh điều hướng nổi hiện đại phía dưới */}
      <nav
        aria-label="Điều hướng nhanh"
        className="fixed bottom-4 left-1/2 z-40 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-primary-700/15 bg-surface-50/95 p-1.5 shadow-[0_12px_40px_var(--theme-nav-shadow)] backdrop-blur-lg"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = !isGiftModalOpen && activeSection === item.id;
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleScrollToSection(e, item.id, item.href)}
              aria-current={isActive ? 'location' : undefined}
              className={`relative flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-colors duration-200 ${
                isActive
                  ? 'text-surface-50'
                  : 'text-ink-700 hover:bg-primary-50 hover:text-primary-700'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="floating-nav-active-pill"
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 -z-10 rounded-full bg-primary-600 shadow-sm"
                />
              )}
              <Icon className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{item.label}</span>
            </a>
          );
        })}

        <span className="mx-0.5 h-5 w-px shrink-0 bg-primary-200" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenGiftModal}
          aria-pressed={isGiftModalOpen}
          className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
            isGiftModalOpen
              ? 'border-primary-600 bg-primary-600 text-surface-50 shadow-sm'
              : 'border-primary-600/25 bg-primary-50/80 text-primary-700 hover:bg-primary-100'
          }`}
        >
          <Gift className="h-4 w-4 shrink-0" />
          <span>Mừng cưới</span>
        </button>
      </nav>
    </>
  );
}
