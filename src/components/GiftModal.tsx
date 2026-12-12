import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Gift, X } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { DoubleHappinessIcon } from './common/DoubleHappinessIcon';
import { getCoupleHeadline, getInvitationSide } from '../utils/invitationVariant';

interface GiftModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GiftModal({ isOpen, onClose }: GiftModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const coupleHeadline = getCoupleHeadline(getInvitationSide());

  const handleCopy = async (id: string, accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Fallback nếu trình duyệt chặn clipboard
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-950/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-accent-500/40 bg-surface-50 p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng hộp mừng cưới"
              className="absolute top-4 right-4 rounded-full bg-primary-50 p-2 text-primary-700 transition hover:bg-primary-600 hover:text-surface-50 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-accent-400 shadow">
                <Gift className="h-6 w-6" />
              </div>
              <h3 className="font-display text-3xl font-bold text-ink-900">
                Hộp Mừng Cưới Online
              </h3>
              <p className="mt-1.5 text-xs text-ink-500 sm:text-sm">
                Cảm ơn tình cảm của bạn dành cho {coupleHeadline}
              </p>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {weddingConfig.bankAccounts.map((acc) => {
                const qrUrl = `https://img.vietqr.io/image/${acc.bankId}-${acc.accountNumber}-compact2.png?addInfo=${encodeURIComponent(
                  acc.transferNote,
                )}&accountName=${encodeURIComponent(acc.ownerName)}`;

                const isCopied = copiedId === acc.id;

                return (
                  <div
                    key={acc.id}
                    className="flex flex-col items-center rounded-3xl border border-primary-600/15 bg-white p-5 text-center shadow-sm"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-primary-700 uppercase">
                      <DoubleHappinessIcon className="h-4 w-4 text-primary-600" />
                      <span>{acc.ownerRole}</span>
                    </div>

                    <div className="my-4 overflow-hidden rounded-2xl border border-surface-200 bg-surface-50 p-2">
                      <img
                        src={qrUrl}
                        alt={`Mã QR ${acc.bankName} - ${acc.ownerName}`}
                        className="h-44 w-44 object-contain"
                      />
                    </div>

                    <p className="text-xs font-semibold text-ink-500">{acc.bankName}</p>
                    <p className="mt-0.5 text-sm font-bold text-ink-900">
                      {acc.ownerName}
                    </p>
                    <p className="mt-1 font-mono text-base font-bold tracking-wide text-primary-700">
                      {acc.accountNumber}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleCopy(acc.id, acc.accountNumber)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-primary-50 py-2.5 text-xs font-semibold text-primary-700 transition hover:bg-primary-600 hover:text-surface-50 cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Đã sao chép STK</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Sao chép số tài khoản</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
