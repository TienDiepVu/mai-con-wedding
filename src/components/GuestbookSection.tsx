import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Loader2, MessageSquarePlus, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { fetchWishes, submitWish } from '../services/weddingStorage';
import { WeddingWish } from '../types/wedding';
import { SectionHeading } from './common/SectionHeading';

export function GuestbookSection({ initialGuestName }: { initialGuestName: string }) {
  const [wishes, setWishes] = useState<WeddingWish[]>([]);
  const [loading, setLoading] = useState(true);

  const [authorName, setAuthorName] = useState(initialGuestName);
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let active = true;
    fetchWishes()
      .then((list) => {
        if (active) setWishes(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !message.trim()) {
      setErrorMsg('Bạn hãy điền tên và lời chúc nhé.');
      return;
    }

    setErrorMsg('');
    setSending(true);

    try {
      const created = await submitWish({
        authorName,
        relation: relation || 'Khách mời',
        message,
      });
      setWishes((prev) => [created, ...prev]);
      setMessage('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể gửi lời chúc.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="wishes" className="bg-silk-pattern py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Sổ Lưu Bút"
          title="Gửi Lời Chúc Yêu Thương"
          subtitle="Mỗi lời chúc của bạn sẽ là kỷ niệm đẹp được lưu giữ mãi trên trang thiệp của chúng mình."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Form viết lời chúc */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-crimson-600/15 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-2 text-sm font-bold text-crimson-700">
                <MessageSquarePlus className="h-4 w-4" />
                <span>Viết lời chúc tới đôi uyên ương</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#4A2E2E]">
                    Tên của bạn *
                  </label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Nhập tên của bạn"
                    className="w-full rounded-2xl border border-crimson-600/20 px-4 py-2.5 text-sm outline-none focus:border-crimson-600"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#4A2E2E]">
                    Bạn là gì của dâu/rể?
                  </label>
                  <input
                    type="text"
                    value={relation}
                    onChange={(e) => setRelation(e.target.value)}
                    placeholder="Ví dụ: Bạn cấp 3, Đồng nghiệp, Họ hàng..."
                    className="w-full rounded-2xl border border-crimson-600/20 px-4 py-2.5 text-sm outline-none focus:border-crimson-600"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#4A2E2E]">
                    Lời chúc *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Gửi lời chúc ngọt ngào nhất..."
                    className="w-full rounded-2xl border border-crimson-600/20 px-4 py-2.5 text-sm outline-none focus:border-crimson-600"
                  />
                </div>

                {/* Gợi ý lời chúc nhanh */}
                <div>
                  <p className="mb-2 flex items-center gap-1 text-[11px] font-semibold text-crimson-700 uppercase">
                    <Sparkles className="h-3 w-3" />
                    <span>Gợi ý chọn nhanh</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {weddingConfig.quickWishSuggestions.map((text, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setMessage(text)}
                        className="rounded-xl border border-crimson-100 bg-crimson-50/70 px-2.5 py-1.5 text-left text-[11px] text-[#5B4242] transition hover:border-crimson-400 hover:bg-crimson-100 cursor-pointer"
                      >
                        {text}
                      </button>
                    ))}
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-600">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-crimson-600 py-3 text-xs font-bold tracking-wider text-ivory-50 uppercase shadow transition hover:bg-crimson-700 disabled:opacity-60 cursor-pointer"
                >
                  {sending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Heart className="h-4 w-4 fill-gold-400 text-gold-400" />
                  )}
                  <span>{sending ? 'Đang gửi...' : 'Gửi Lời Chúc'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Tường hiển thị lời chúc */}
          <div className="lg:col-span-7">
            {loading ? (
              <div className="flex h-52 items-center justify-center rounded-3xl border border-crimson-100 bg-white">
                <Loader2 className="h-6 w-6 animate-spin text-crimson-600" />
              </div>
            ) : (
              <div className="grid max-h-[540px] gap-4 overflow-y-auto pr-1 sm:grid-cols-2">
                {wishes.map((wish, idx) => (
                  <motion.article
                    key={wish.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                    className="flex flex-col justify-between rounded-3xl border border-crimson-600/12 bg-white p-5 shadow-sm"
                  >
                    <p className="text-sm leading-relaxed text-[#3F2A2A]">
                      “{wish.message}”
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-ivory-200 pt-3">
                      <div>
                        <p className="text-sm font-bold text-crimson-700">
                          {wish.authorName}
                        </p>
                        <p className="text-[11px] text-[#7D6060]">{wish.relation}</p>
                      </div>
                      <Heart className="h-4 w-4 fill-crimson-500/20 text-crimson-600" />
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
