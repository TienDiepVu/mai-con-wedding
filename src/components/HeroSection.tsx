import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, CalendarHeart, Heart, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { getCoupleHeadline, getInvitationSide, getPrimaryAddress } from '../utils/invitationVariant';
import { DoubleHappinessIcon } from './common/DoubleHappinessIcon';

interface HeroSectionProps {
  guestName: string;
}

export function HeroSection({ guestName }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const invitationSide = getInvitationSide();
  const coupleHeadline = getCoupleHeadline(invitationSide);
  const primaryAddress = getPrimaryAddress(invitationSide);
  const names =
    invitationSide === 'bride'
      ? [weddingConfig.bride.shortName, weddingConfig.groom.shortName]
      : [weddingConfig.groom.shortName, weddingConfig.bride.shortName];

  return (
    <section className="relative overflow-hidden bg-silk-pattern text-ink-900">
      {/* Chữ Song Hỉ watermark khổ lớn phía sau tạo điểm nhấn hiện đại */}
      <div className="pointer-events-none absolute -top-12 -right-12 opacity-[0.06] sm:top-6 sm:right-10">
        <DoubleHappinessIcon className="h-[340px] w-[340px] text-primary-700 sm:h-[480px] sm:w-[480px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 pt-6 pb-12 sm:px-8 sm:pt-16 sm:pb-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
        {/* Cột nội dung bên trái */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-accent-600/35 bg-white/70 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-primary-700 uppercase backdrop-blur-sm">
            <DoubleHappinessIcon className="h-4 w-4 text-accent-600" />
            <span>Save The Date • Lễ Thành Hôn</span>
          </div>

          <h1 className="mt-6 flex items-center whitespace-nowrap font-script text-4xl leading-[1.08] font-semibold tracking-tight text-primary-700 sm:text-6xl lg:text-7xl">
            {names[0]}
            <motion.span
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.18, 1] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-1 inline-flex text-accent-600 sm:mx-3"
            >
              <Heart className="h-6 w-6 fill-current sm:h-9 sm:w-9" />
            </motion.span>
            {names[1]}
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-700 sm:text-base">
            {guestName
              ? `Trân trọng kính mời ${guestName} đến chung vui và chúc phúc cho hành trình mới của chúng mình.`
              : 'Hạnh phúc trọn vẹn nhất là khi được sẻ chia khoảnh khắc về chung một nhà cùng những người thân yêu.'}
          </p>

          <div className="mt-7 hidden flex-wrap gap-3 text-xs sm:flex sm:text-sm">
            <div className="flex items-center gap-2 rounded-2xl border border-accent-600/25 bg-white/65 px-4 py-2.5">
              <CalendarHeart className="h-4 w-4 text-accent-600" />
              <span>{weddingConfig.weddingDateDisplay}</span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-accent-600/25 bg-white/65 px-4 py-2.5">
              <MapPin className="h-4 w-4 text-accent-600" />
              <span>{primaryAddress}</span>
            </div>
          </div>

          <div className="mt-8 hidden flex-wrap items-center gap-4 sm:flex">
            <a
              href="#rsvp"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-700 px-7 py-3.5 text-xs font-bold tracking-wider text-surface-50 uppercase shadow-lg transition hover:bg-primary-800"
            >
              Xác nhận tham dự
            </a>
            <a
              href="#couple"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-700/25 px-6 py-3.5 text-xs font-semibold tracking-wider text-primary-700 uppercase transition hover:border-accent-600 hover:text-accent-600"
            >
              <span>Xem thiệp mời</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Cột ảnh cưới khung vòm bên phải */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none"
        >
          <div className="relative mx-auto aspect-[2/3] max-w-[360px] overflow-hidden rounded-t-[999px] rounded-b-3xl border-2 border-accent-500/70 bg-white/70 p-2.5 shadow-2xl">
            <img
              src={weddingConfig.heroPhotoUrl}
              alt={coupleHeadline}
              className="h-full w-full rounded-t-[999px] rounded-b-2xl object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-primary-950/80 to-transparent" />
            <div className="absolute right-6 bottom-6 left-6 flex items-center justify-between text-xs tracking-widest text-surface-50/90 uppercase">
              <span>{weddingConfig.lunarDateDisplay}</span>
              <DoubleHappinessIcon className="h-6 w-6 text-accent-400" variant="seal" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
