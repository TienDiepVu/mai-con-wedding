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

// Lịch tháng 12/2026 (01/12/2026 là Thứ Ba -> lệch 1 ô so với Thứ Hai)
const DECEMBER_2026_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const WEEK_HEADERS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingConfig.weddingDateIso),
  );

  const weddingDayNumber = new Date(weddingConfig.weddingDateIso).getDate();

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
    <section className="relative overflow-hidden bg-crimson-velvet py-20 text-ivory-50 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Đếm Ngược Khoảnh Khắc"
          title="Save The Date"
          subtitle={`${weddingConfig.weddingDateDisplay} — ${weddingConfig.lunarDateDisplay}`}
          light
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
                  className="flex flex-col items-center justify-center rounded-3xl border border-gold-500/35 bg-crimson-950/45 px-4 py-7 backdrop-blur-sm"
                >
                  <span className="font-display text-5xl font-bold tracking-tight text-gold-400 sm:text-6xl">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="mt-2 text-xs font-medium tracking-[0.2em] text-ivory-200/80 uppercase">
                    {unit.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 text-center text-sm leading-relaxed text-ivory-200/85 lg:text-left">
              Mỗi giây trôi qua đều đưa chúng mình đến gần hơn với ngày được nắm tay nhau trước sự chúc phúc của bạn.
            </p>
          </div>

          {/* Tờ lịch mini đánh dấu ngày cưới */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-sm rounded-3xl border border-gold-500/40 bg-ivory-50 p-6 text-[#2B1B1B] shadow-2xl lg:col-span-5"
          >
            <div className="mb-4 flex items-center justify-between border-b border-crimson-100 pb-3">
              <span className="font-display text-2xl font-bold text-crimson-700">
                Tháng 12 / 2026
              </span>
              <span className="rounded-full bg-crimson-50 px-3 py-1 text-[11px] font-semibold text-crimson-700">
                Ngày Hỉ
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold text-[#6B4F4F]">
              {WEEK_HEADERS.map((d) => (
                <div key={d} className="py-1">
                  {d}
                </div>
              ))}
            </div>

            <div className="mt-1 grid grid-cols-7 gap-1.5 text-center text-xs">
              {/* Ô trống đầu tháng 12/2026 (bắt đầu từ Thứ Ba) */}
              <div />
              {DECEMBER_2026_DAYS.map((day) => {
                const isWeddingDay = day === weddingDayNumber;
                return (
                  <div
                    key={day}
                    className={`relative flex h-9 items-center justify-center rounded-full font-medium ${
                      isWeddingDay
                        ? 'bg-crimson-600 font-bold text-ivory-50 shadow-md'
                        : 'text-[#3F2A2A]'
                    }`}
                  >
                    {isWeddingDay && (
                      <Heart className="absolute -top-1.5 -right-1 h-4 w-4 fill-gold-400 text-gold-400" />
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
