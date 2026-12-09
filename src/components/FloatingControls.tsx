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
  onToggleMusic: () => void;
  onOpenGiftModal: () => void;
}

const navItems = [
  { href: '#couple', label: 'Cặp đôi', icon: HeartHandshake },
  { href: '#events', label: 'Lịch trình', icon: CalendarHeart },
  { href: '#gallery', label: 'Album', icon: Images },
  { href: '#rsvp', label: 'Tham dự', icon: MessageSquareHeart },
];

export function FloatingControls({
  isPlayingMusic,
  onToggleMusic,
  onOpenGiftModal,
}: FloatingControlsProps) {
  return (
    <>
      {/* Nút điều khiển nhạc nền góc trên phải */}
      <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleMusic}
          title={weddingConfig.musicTitle}
          className="group flex items-center gap-2.5 rounded-full border border-crimson-600/20 bg-ivory-50/90 px-3.5 py-2 text-xs font-semibold text-crimson-800 shadow-lg backdrop-blur-md transition hover:border-crimson-600/40 hover:bg-white cursor-pointer"
        >
          <motion.span
            animate={isPlayingMusic ? { rotate: 360 } : { rotate: 0 }}
            transition={
              isPlayingMusic
                ? { repeat: Infinity, duration: 4, ease: 'linear' }
                : { duration: 0.3 }
            }
            className="flex h-7 w-7 items-center justify-center rounded-full bg-crimson-600 text-ivory-50"
          >
            <Disc3 className="h-4 w-4" />
          </motion.span>
          <span className="hidden max-w-[140px] truncate sm:inline">
            {isPlayingMusic ? 'Đang phát nhạc' : 'Bật nhạc nền'}
          </span>
          {isPlayingMusic ? (
            <Pause className="h-3.5 w-3.5 text-crimson-600" />
          ) : (
            <Play className="h-3.5 w-3.5 text-crimson-600" />
          )}
        </button>
      </div>

      {/* Thanh điều hướng nổi hiện đại phía dưới */}
      <nav
        aria-label="Điều hướng nhanh"
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-crimson-700/15 bg-ivory-50/92 p-1.5 shadow-[0_12px_40px_rgba(110,13,21,0.18)] backdrop-blur-lg"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#4A2E2E] transition hover:bg-crimson-50 hover:text-crimson-700"
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{item.label}</span>
            </a>
          );
        })}

        <button
          type="button"
          onClick={onOpenGiftModal}
          className="flex items-center gap-1.5 rounded-full bg-crimson-600 px-3.5 py-2 text-xs font-semibold text-ivory-50 shadow-sm transition hover:bg-crimson-700 cursor-pointer"
        >
          <Gift className="h-4 w-4" />
          <span>Mừng cưới</span>
        </button>
      </nav>
    </>
  );
}
