import { motion } from 'framer-motion';
import {
  Disc3,
  Pause,
  Play,
} from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface FloatingControlsProps {
  isPlayingMusic: boolean;
  musicEnabled: boolean;
  onToggleMusic: () => void;
}

export function FloatingControls({
  isPlayingMusic,
  musicEnabled,
  onToggleMusic,
}: FloatingControlsProps) {
  return (
    <>
      {/* Nút điều khiển nhạc nền góc dưới phải */}
      {musicEnabled && (
        <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2">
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
    </>
  );
}
