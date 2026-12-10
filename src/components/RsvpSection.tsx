import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle2, HeartHandshake, Loader2, Send } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { themePresets } from '../config/themePresets';
import { getActiveStorageProvider, submitRsvp } from '../services/weddingStorage';
import { AttendanceStatus } from '../types/wedding';
import { SectionHeading } from './common/SectionHeading';

interface RsvpSectionProps {
  initialGuestName: string;
}

export function RsvpSection({ initialGuestName }: RsvpSectionProps) {
  const [guestName, setGuestName] = useState(initialGuestName);
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<AttendanceStatus>('attending');
  const [guestCount, setGuestCount] = useState(1);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['tiec-cuoi']);
  const [note, setNote] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const provider = getActiveStorageProvider();

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setErrorMsg('Vui lòng nhập họ tên của bạn.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    try {
      await submitRsvp({
        guestName: guestName.trim(),
        phone: phone.trim(),
        status,
        guestCount: status === 'attending' ? guestCount : 0,
        attendingEvents: status === 'attending' ? selectedEvents : [],
        note: note.trim(),
      });
      setSubmitted(true);
      if (status === 'attending') {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.7 },
          colors: themePresets[weddingConfig.theme].confettiColors,
        });
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Có lỗi xảy ra, vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="relative bg-frosted-rose py-20 text-ink-900 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Phản Hồi Tham Dự"
          title="Xác Nhận Tham Dự"
          subtitle="Hãy cho chúng mình biết bạn sẽ đến chung vui để chuẩn bị đón tiếp chu đáo nhất nhé."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/80 bg-white/65 p-6 text-ink-900 shadow-xl backdrop-blur-xl sm:p-9"
        >
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mt-4 font-display text-3xl font-bold text-primary-700">
                Cảm Ơn {guestName}!
              </h3>
              <p className="mt-2 text-sm text-ink-500">
                {status === 'attending'
                  ? 'Chúng mình đã ghi nhận xác nhận tham dự của bạn. Hẹn gặp bạn trong ngày vui nhé!'
                  : 'Dù không thể có mặt trực tiếp, tình cảm và lời chúc của bạn luôn rất đáng quý với chúng mình.'}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full border border-primary-600/30 px-5 py-2 text-xs font-semibold text-primary-700 transition hover:bg-primary-50 cursor-pointer"
              >
                Cập nhật lại thông tin
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wide text-ink-700 uppercase">
                    Tên của bạn *
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Ví dụ: Anh Minh / Chị Lan"
                    className="w-full rounded-2xl border border-primary-600/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-600 focus:ring-2 focus:ring-primary-600/15"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold tracking-wide text-ink-700 uppercase">
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Để ban tổ chức tiện liên hệ"
                    className="w-full rounded-2xl border border-primary-600/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-600 focus:ring-2 focus:ring-primary-600/15"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold tracking-wide text-ink-700 uppercase">
                  Bạn có thể tham dự không?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setStatus('attending')}
                    className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition cursor-pointer ${
                      status === 'attending'
                        ? 'border-primary-600 bg-primary-600 text-surface-50 shadow-md'
                        : 'border-primary-600/20 bg-white text-ink-700 hover:bg-primary-50'
                    }`}
                  >
                    <HeartHandshake className="h-4 w-4" />
                    <span>Chắc chắn tham dự</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus('declined')}
                    className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition cursor-pointer ${
                      status === 'declined'
                        ? 'border-primary-800 bg-primary-800 text-surface-50 shadow-md'
                        : 'border-primary-600/20 bg-white text-ink-700 hover:bg-primary-50'
                    }`}
                  >
                    Rất tiếc bận rồi
                  </button>
                </div>
              </div>

              {status === 'attending' && (
                <div className="grid gap-4 rounded-2xl border border-primary-100 bg-primary-50/50 p-4 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <label className="mb-1.5 block text-xs font-semibold text-ink-700 uppercase">
                      Số người đi
                    </label>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full rounded-xl border border-primary-600/20 bg-white px-3 py-2.5 text-sm outline-none"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} người
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-8">
                    <label className="mb-1.5 block text-xs font-semibold text-ink-700 uppercase">
                      Buổi lễ tham dự
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {weddingConfig.events.map((evt) => {
                        const checked = selectedEvents.includes(evt.id);
                        return (
                          <button
                            key={evt.id}
                            type="button"
                            onClick={() => toggleEvent(evt.id)}
                            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                              checked
                                ? 'border-primary-600 bg-primary-600 text-surface-50'
                                : 'border-primary-600/25 bg-white text-ink-700'
                            }`}
                          >
                            {evt.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wide text-ink-700 uppercase">
                  Ghi chú thêm (ăn chay, dị ứng món...)
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Nhắn nhỏ cho cô dâu chú rể nếu có yêu cầu đặc biệt..."
                  className="w-full rounded-2xl border border-primary-600/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-600 focus:ring-2 focus:ring-primary-600/15"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-red-50 px-4 py-2 text-xs font-medium text-red-700">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 py-3.5 text-sm font-bold tracking-wider text-surface-50 uppercase shadow-lg transition hover:bg-primary-700 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>{submitting ? 'Đang gửi xác nhận...' : 'Gửi Xác Nhận Tham Dự'}</span>
              </button>

              <p className="text-center text-[11px] text-ink-500">
                Chế độ lưu trữ hiện tại:{' '}
                <span className="font-semibold text-primary-700 uppercase">
                  {provider === 'local' ? 'Demo (LocalStorage)' : provider}
                </span>
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
