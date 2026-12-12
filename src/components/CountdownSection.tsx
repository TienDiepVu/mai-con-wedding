import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { SectionHeading } from './common/SectionHeading';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const WEEK_HEADERS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingConfig.weddingDateIso),
  );

  const targetDate = new Date(weddingConfig.weddingDateIso);
  const weddingYear = targetDate.getFullYear();
  const weddingMonth = targetDate.getMonth(); // 0-indexed
  const weddingDayNumber = targetDate.getDate();

  const daysInMonth = new Date(weddingYear, weddingMonth + 1, 0).getDate();
  const firstWeekdayJs = new Date(weddingYear, weddingMonth, 1).getDay(); // 0 = CN, 1 = T2 ... 6 = T7
  const leadingEmptyDays = (firstWeekdayJs + 6) % 7;
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const monthLabel = `Tháng ${String(weddingMonth + 1).padStart(2, '0')} / ${weddingYear}`;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingConfig.weddingDateIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Ngày', value: timeLeft.days },
    { label: 'Giờ', value: timeLeft.hours },
    { label: 'Phút', value: timeLeft.minutes },
    { label: 'Giây', value: timeLeft.seconds },
  ];

  return (
    <section className="relative overflow-hidden bg-frosted-rose py-12 text-ink-900 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Đếm Ngược Khoảnh Khắc"
          title="Save The Date"
          subtitle={`${weddingConfig.weddingDateDisplay} — ${weddingConfig.lunarDateDisplay}`}
        />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Đồng hồ đếm ngược */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {units.map((unit, idx) => (
                <motion.div
                  key={unit.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="flex flex-col items-center justify-center rounded-3xl border border-primary-200/80 bg-white/70 px-4 py-7 shadow-sm backdrop-blur-sm"
                >
                  <span className="font-display text-5xl font-bold tracking-tight text-primary-700 sm:text-6xl">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="mt-2 text-xs font-medium tracking-[0.2em] text-ink-500 uppercase">
                    {unit.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 text-center text-sm leading-relaxed text-ink-700 lg:text-left">
              Mỗi giây trôi qua đều đưa chúng mình đến gần hơn với ngày được nắm tay nhau trước sự chúc phúc của bạn.
            </p>
          </div>

          {/* Tờ lịch mini đánh dấu ngày cưới */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-sm rounded-3xl border border-white/80 bg-white/65 p-6 text-ink-900 shadow-xl backdrop-blur-xl lg:col-span-5"
          >
            <div className="mb-4 flex items-center justify-between border-b border-primary-100 pb-3">
              <span className="font-display text-2xl font-bold text-primary-700">
                {monthLabel}
              </span>
              <span className="rounded-full bg-primary-50 px-3 py-1 text-[11px] font-semibold text-primary-700">
                Ngày Hỉ
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold text-ink-500">
              {WEEK_HEADERS.map((d) => (
                <div key={d} className="py-1">
                  {d}
                </div>
              ))}
            </div>

            <div className="mt-1 grid grid-cols-7 gap-1.5 text-center text-xs">
              {Array.from({ length: leadingEmptyDays }).map((_, idx) => (
                <div key={`empty-${idx}`} />
              ))}
              {monthDays.map((day) => {
                const isWeddingDay = day === weddingDayNumber;
                return (
                  <div
                    key={day}
                    className={`relative flex h-9 items-center justify-center rounded-full font-medium ${
                      isWeddingDay
                        ? 'bg-primary-600 font-bold text-surface-50 shadow-md'
                        : 'text-ink-700'
                    }`}
                  >
                    {isWeddingDay && (
                      <Heart className="absolute -top-1.5 -right-1 h-4 w-4 fill-accent-400 text-accent-400" />
                    )}
                    <span>{day}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
