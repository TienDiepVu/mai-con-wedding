import { motion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { SectionHeading } from './common/SectionHeading';
import { getInvitationSide, getPrimaryMapEmbedUrl } from '../utils/invitationVariant';

export function EventsSection() {
  const invitationSide = getInvitationSide();
  const orderedEvents =
    invitationSide === 'bride'
      ? [...weddingConfig.events].sort((a, b) => (a.id === 'vu-quy' ? -1 : b.id === 'vu-quy' ? 1 : 0))
      : [...weddingConfig.events].sort((a, b) => (a.id === 'thanh-hon' ? -1 : b.id === 'thanh-hon' ? 1 : 0));
  const mapEmbedUrl = getPrimaryMapEmbedUrl(invitationSide);
  const primaryEvent = orderedEvents[0];
  const sideEventAddress =
    invitationSide === 'bride'
      ? {
          venueName: 'Tư Gia Nhà Gái',
          address: weddingConfig.bride.parents.address,
          mapUrl: weddingConfig.events.find((item) => item.id === 'vu-quy')?.mapUrl,
        }
      : {
          venueName: 'Tư Gia Nhà Trai',
          address: weddingConfig.groom.parents.address,
          mapUrl: weddingConfig.events.find((item) => item.id === 'thanh-hon')?.mapUrl,
        };
  return (
    <section id="events" className="bg-surface-100/80 py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Thời Gian & Địa Điểm"
          title="Lịch Trình Ngày Trọng Đại"
          subtitle="Sự hiện diện của bạn là món quà trân quý nhất đối với gia đình hai bên."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {orderedEvents.map((evt, idx) => {
            const isParty = evt.id === 'tiec-cuoi';
            const venueName = isParty ? sideEventAddress.venueName : evt.venueName;
            const address = isParty ? sideEventAddress.address : evt.address;
            const mapUrl = isParty ? (sideEventAddress.mapUrl ?? evt.mapUrl) : evt.mapUrl;
            const time = isParty && invitationSide === 'bride' ? '8:00' : evt.time;
            return (
            <motion.article
              key={evt.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-3xl border border-primary-600/15 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-primary-600 px-3 py-1 text-[11px] font-semibold tracking-wider text-surface-50 uppercase">
                    {evt.subtitle}
                  </span>
                  <div className="flex items-center gap-1" title="Gợi ý trang phục">
                    {evt.dressCode.map((hex) => (
                      <span
                        key={hex}
                        className="h-3.5 w-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-ink-900">
                  {evt.title}
                </h3>

                <div className="mt-4 space-y-2.5 text-sm text-ink-700">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-primary-600" />
                    <span className="font-semibold text-primary-700">{time}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 shrink-0 text-primary-600" />
                    <span>{evt.dateLabel}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                    <div>
                      <p className="font-semibold text-ink-900">{venueName}</p>
                      <p className="text-xs leading-relaxed text-ink-500">
                        {address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-primary-600/25 bg-primary-50/70 px-4 py-2.5 text-xs font-semibold tracking-wide text-primary-700 uppercase transition hover:bg-primary-600 hover:text-surface-50"
              >
                <span>Mở Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </motion.article>
            );
          })}
        </div>

        {/* Khung bản đồ trực quan địa điểm tiệc chính */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 overflow-hidden rounded-3xl border border-primary-600/15 bg-white p-2 shadow-sm"
        >
          <iframe
            title={`Bản đồ địa điểm ${primaryEvent.title}`}
            src={mapEmbedUrl}
            className="h-72 w-full rounded-2xl sm:h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
