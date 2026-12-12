import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { PersonInfo } from '../types/wedding';
import { SectionHeading } from './common/SectionHeading';
import { DoubleHappinessIcon } from './common/DoubleHappinessIcon';
import { getInvitationSide } from '../utils/invitationVariant';

function PersonCard({
  person,
  familySide,
  delay = 0,
}: {
  person: PersonInfo;
  familySide: string;
  delay?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay }}
      className="group relative overflow-hidden rounded-3xl border border-primary-600/12 bg-white p-6 shadow-[0_12px_40px_var(--theme-shadow-tint)] transition hover:shadow-[0_20px_50px_var(--theme-shadow-tint)] sm:p-8"
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="h-44 w-44 overflow-hidden rounded-full border-4 border-primary-100 p-1 shadow-md sm:h-52 sm:w-52">
            <img
              src={person.avatarUrl}
              alt={person.fullName}
              className="h-full w-full rounded-full object-scale-down"
            />
          </div>
          {person.role && (
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary-600 px-4 py-1 text-[11px] font-semibold tracking-widest text-surface-50 uppercase shadow">
              {person.role}
            </span>
          )}
        </div>

        <p className="text-xs font-semibold tracking-[0.22em] text-primary-600 uppercase">
          {familySide}
        </p>
        <h3 className="mt-1.5 font-script text-4xl font-semibold text-primary-700 sm:text-5xl">
          {person.fullName}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-500">
          {person.bio}
        </p>

        <div className="mt-6 w-full rounded-2xl border border-surface-200 bg-surface-100/70 px-5 py-4 text-sm">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-primary-700 uppercase">
            Song Thân
          </p>
          <p className="mt-1.5 font-medium text-ink-900">{person.parents.father}</p>
          <p className="font-medium text-ink-900">{person.parents.mother}</p>
          <p className="mt-1 text-xs text-ink-500">{person.parents.address}</p>
        </div>
      </div>
    </motion.article>
  );
}

export function CoupleSection() {
  const invitationSide = getInvitationSide();
  const people =
    invitationSide === 'bride'
      ? [
          { person: weddingConfig.bride, familySide: 'Nhà Gái', delay: 0 },
          { person: weddingConfig.groom, familySide: 'Nhà Trai', delay: 0.12 },
        ]
      : [
          { person: weddingConfig.groom, familySide: 'Nhà Trai', delay: 0 },
          { person: weddingConfig.bride, familySide: 'Nhà Gái', delay: 0.12 },
        ];
  return (
    <section id="couple" className="bg-silk-pattern py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Nhân Vật Chính"
          title="Cô Dâu & Chú Rể"
          subtitle="Hai gia đình trân trọng báo tin lễ thành hôn của hai con trước sự chứng kiến của người thân và bạn bè."
        />

        <div className="relative grid gap-8 md:grid-cols-2 lg:gap-12">
          <PersonCard {...people[0]} />

          {/* Huy hiệu Song Hỉ kết nối hai bên trên màn hình lớn */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:flex">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-accent-500/60 bg-primary-600 text-surface-50 shadow-xl">
              <DoubleHappinessIcon className="h-9 w-9 text-accent-400" />
            </div>
          </div>

          <PersonCard {...people[1]} />
        </div>
      </div>
    </section>
  );
}
