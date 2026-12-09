import { motion } from 'framer-motion';
import { ArrowDown, CalendarHeart, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { DoubleHappinessIcon } from './common/DoubleHappinessIcon';

interface HeroSectionProps {
  guestName: string;
}

export function HeroSection({ guestName }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-crimson-velvet text-ivory-50">
      {/* Chữ Song Hỉ watermark khổ lớn phía sau tạo điểm nhấn hiện đại */}
      <div className="pointer-events-none absolute -top-12 -right-12 opacity-[0.06] sm:top-6 sm:right-10">
        <DoubleHappinessIcon className="h-[340px] w-[340px] text-ivory-50 sm:h-[480px] sm:w-[480px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-24">
        {/* Cột nội dung bên trái */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-gold-500/40 bg-crimson-950/45 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-gold-400 uppercase backdrop-blur-sm">
            <DoubleHappinessIcon className="h-4 w-4 text-gold-400" />
            <span>Save The Date • Lễ Thành Hôn</span>
          </div>

          <h1 className="mt-6 font-display text-5xl leading-[1.08] font-semibold tracking-tight text-ivory-50 sm:text-6xl lg:text-7xl">
            {weddingConfig.groom.shortName}
            <span className="mx-3 inline-block font-script text-4xl text-gold-400 sm:text-5xl">
              &amp;
            </span>
            <br className="hidden sm:block" />
            {weddingConfig.bride.shortName}
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-ivory-200/85 sm:text-base">
            {guestName
              ? `Trân trọng kính mời ${guestName} đến chung vui và chúc phúc cho hành trình mới của chúng mình.`
              : 'Hạnh phúc trọn vẹn nhất là khi được sẻ chia khoảnh khắc về chung một nhà cùng những người thân yêu.'}
          </p>

          <div className="mt-7 flex flex-wrap gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 rounded-2xl border border-gold-500/30 bg-crimson-950/35 px-4 py-2.5">
              <CalendarHeart className="h-4 w-4 text-gold-400" />
              <span>{weddingConfig.weddingDateDisplay}</span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-gold-500/30 bg-crimson-950/35 px-4 py-2.5">
              <MapPin className="h-4 w-4 text-gold-400" />
              <span>{weddingConfig.events[2].address}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#rsvp"
              className="inline-flex items-center gap-2 rounded-full bg-ivory-50 px-7 py-3.5 text-xs font-bold tracking-wider text-crimson-700 uppercase shadow-lg transition hover:bg-gold-400 hover:text-crimson-950"
            >
              Xác nhận tham dự
            </a>
            <a
              href="#couple"
              className="inline-flex items-center gap-2 rounded-full border border-ivory-200/35 px-6 py-3.5 text-xs font-semibold tracking-wider text-ivory-50 uppercase transition hover:border-gold-400 hover:text-gold-400"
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
          <div className="relative mx-auto aspect-[4/5] max-w-[420px] overflow-hidden rounded-t-[999px] rounded-b-3xl border-2 border-gold-500/50 bg-crimson-950 p-2.5 shadow-2xl">
            <img
              src={weddingConfig.heroPhotoUrl}
              alt={weddingConfig.coupleHeadline}
              className="h-full w-full rounded-t-[999px] rounded-b-2xl object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-crimson-950/80 to-transparent" />
            <div className="absolute right-6 bottom-6 left-6 flex items-center justify-between text-xs tracking-widest text-ivory-50/90 uppercase">
              <span>{weddingConfig.lunarDateDisplay}</span>
              <DoubleHappinessIcon className="h-6 w-6 text-gold-400" variant="seal" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
