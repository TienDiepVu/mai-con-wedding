import { FormEvent, useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  Heart,
  HeartHandshake,
  Loader2,
  MessageSquarePlus,
  Send,
} from "lucide-react";
import { weddingConfig } from "../config/weddingConfig";
import { themePresets } from "../config/themePresets";
import {
  fetchWishes,
  getActiveStorageProvider,
  submitRsvp,
  submitWish,
} from "../services/weddingStorage";
import { AttendanceStatus, WeddingWish } from "../types/wedding";
import { SectionHeading } from "./common/SectionHeading";
import { getGuestResponseId, getInvitationSide } from "../utils/invitationVariant";

interface RsvpSectionProps {
  initialGuestName: string;
}

export function RsvpSection({ initialGuestName }: RsvpSectionProps) {
  const [guestName, setGuestName] = useState(initialGuestName);
  const [status, setStatus] = useState<AttendanceStatus>("attending");
  const [guestCount, setGuestCount] = useState(1);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(["tiec-cuoi"]);
  const [wishMessage, setWishMessage] = useState("");
  const [wishes, setWishes] = useState<WeddingWish[]>([]);
  const [loadingWishes, setLoadingWishes] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const provider = getActiveStorageProvider();
  const invitationSide = getInvitationSide();
  const guestResponseId = getGuestResponseId(invitationSide);
  const invitationSideLabel =
    invitationSide === "bride" ? "Khách nhà gái" : "Khách nhà trai";
  const savedDraftKey = `mai-con-rsvp-draft-${invitationSide}`;

  useEffect(() => {
    let active = true;
    try {
      const savedDraft = window.localStorage.getItem(savedDraftKey);
      if (savedDraft) {
        const draft = JSON.parse(savedDraft) as {
          guestName?: string;
          status?: AttendanceStatus;
          guestCount?: number;
          selectedEvents?: string[];
          wishMessage?: string;
        };
        if (draft.guestName) setGuestName(draft.guestName);
        if (draft.status) setStatus(draft.status);
        if (draft.guestCount) setGuestCount(draft.guestCount);
        if (draft.selectedEvents) setSelectedEvents(draft.selectedEvents);
        if (draft.wishMessage) setWishMessage(draft.wishMessage);
      }
    } catch {
      // Ignore invalid local draft data.
    }
    fetchWishes()
      .then((list) => {
        if (!active) return;
        setWishes(list);
        const ownWish = list.find((wish) => wish.id === guestResponseId);
        if (ownWish) {
          setWishMessage((current) => current || ownWish.message);
          setGuestName((current) => current.trim() || ownWish.authorName);
        }
      })
      .finally(() => {
        if (active) setLoadingWishes(false);
      });
    return () => {
      active = false;
    };
  }, [guestResponseId, savedDraftKey]);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setErrorMsg("Vui lòng nhập họ tên của bạn.");
      return;
    }

    setErrorMsg("");
    setSubmitting(true);

    try {
      await submitRsvp({
        id: guestResponseId,
        guestName: guestName.trim(),
        invitationSide,
        phone: "",
        status,
        guestCount: status === "attending" ? guestCount : 0,
        attendingEvents: status === "attending" ? selectedEvents : [],
        note: wishMessage.trim(),
      });
      window.localStorage.setItem(
        savedDraftKey,
        JSON.stringify({
          guestName: guestName.trim(),
          status,
          guestCount,
          selectedEvents,
          wishMessage: wishMessage.trim(),
        }),
      );
      if (wishMessage.trim()) {
        const wish =
          provider === "sheets"
            ? {
                id: guestResponseId,
                authorName: guestName.trim(),
                relation: invitationSideLabel,
                message: wishMessage.trim(),
                createdAt: new Date().toISOString(),
              }
            : await submitWish({
                authorName: guestName.trim(),
                relation: invitationSideLabel,
                message: wishMessage.trim(),
              });
        setWishes((prev) => [
          wish,
          ...prev.filter(
            (item) =>
              item.id !== guestResponseId &&
              item.authorName.trim().toLowerCase() !== guestName.trim().toLowerCase(),
          ),
        ]);
      }
      setSubmitted(true);
      if (status === "attending") {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.7 },
          colors: themePresets[weddingConfig.theme].confettiColors,
        });
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Có lỗi xảy ra, vui lòng thử lại.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative bg-frosted-rose py-12 text-ink-900 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Phản Hồi & Lời Chúc"
          title="Gửi Lời Chúc và Xác Nhận"
          subtitle="Cho chúng mình biết bạn sẽ tham dự và để lại lời chúc yêu thương trong cùng một lần gửi nhé."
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
                {status === "attending"
                  ? "Chúng mình đã ghi nhận xác nhận tham dự của bạn. Hẹn gặp bạn trong ngày vui nhé!"
                  : "Dù không thể có mặt trực tiếp, tình cảm và lời chúc của bạn luôn rất đáng quý với chúng mình."}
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
                <label className="mb-2 block text-xs font-semibold tracking-wide text-ink-700 uppercase">
                  Bạn có thể tham dự không?
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setStatus("attending")}
                    className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition cursor-pointer ${
                      status === "attending"
                        ? "border-primary-600 bg-primary-600 text-surface-50 shadow-md"
                        : "border-primary-600/20 bg-white text-ink-700 hover:bg-primary-50"
                    }`}
                  >
                    <HeartHandshake className="h-4 w-4" />
                    <span>Chắc chắn tham dự</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus("declined")}
                    className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition cursor-pointer ${
                      status === "declined"
                        ? "border-primary-800 bg-primary-800 text-surface-50 shadow-md"
                        : "border-primary-600/20 bg-white text-ink-700 hover:bg-primary-50"
                    }`}
                  >
                    Rất tiếc bận rồi
                  </button>
                </div>
              </div>

              {status === "attending" && (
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
                                ? "border-primary-600 bg-primary-600 text-surface-50"
                                : "border-primary-600/25 bg-white text-ink-700"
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
                <label className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-ink-700 uppercase">
                  <MessageSquarePlus className="h-4 w-4" />
                  Lời chúc
                </label>
                <textarea
                  rows={3}
                  value={wishMessage}
                  onChange={(e) => setWishMessage(e.target.value)}
                  placeholder="Gửi lời chúc ngọt ngào nhất..."
                  className="w-full rounded-2xl border border-primary-600/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-600 focus:ring-2 focus:ring-primary-600/15"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {weddingConfig.quickWishSuggestions.map((text) => (
                    <button
                      key={text}
                      type="button"
                      onClick={() => setWishMessage(text)}
                      className="rounded-xl border border-primary-100 bg-primary-50/70 px-2.5 py-1.5 text-left text-[11px] text-ink-700 transition hover:border-primary-400 hover:bg-primary-100 cursor-pointer"
                    >
                      {text}
                    </button>
                  ))}
                </div>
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
                <span>
                  {submitting ? "Đang gửi..." : "Gửi Xác Nhận & Lời Chúc"}
                </span>
              </button>

              <p className="text-center text-[11px] text-ink-500">
                Chế độ lưu trữ hiện tại:{" "}
                <span className="font-semibold text-primary-700 uppercase">
                  {provider === "local" ? "Demo (LocalStorage)" : provider}
                </span>
              </p>
            </form>
          )}
        </motion.div>

        <div className="mt-10">
          <h3 className="mb-4 text-center font-display text-2xl font-semibold text-primary-700">
            Lời Chúc Yêu Thương
          </h3>
          {loadingWishes ? (
            <div className="flex h-32 items-center justify-center rounded-3xl border border-primary-100 bg-white">
              <Loader2 className="h-6 w-6 animate-spin text-primary-600" />
            </div>
          ) : (
            <div className="grid max-h-[540px] gap-4 overflow-y-auto pr-1">
              {wishes.map((wish, idx) => (
                <motion.article
                  key={wish.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.25),
                  }}
                  className="flex flex-col justify-between rounded-3xl border border-primary-600/12 bg-white p-5 shadow-sm"
                >
                  <p className="text-sm leading-relaxed text-ink-700">
                    “{wish.message}”
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-surface-200 pt-3">
                    <p className="text-sm font-bold text-primary-700">
                      {wish.authorName}
                    </p>
                    <Heart className="h-4 w-4 fill-primary-500/20 text-primary-600" />
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
