import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { PersonInfo } from '../types/wedding';
import { SectionHeading } from './common/SectionHeading';
import { DoubleHappinessIcon } from './common/DoubleHappinessIcon';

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
      className="group relative overflow-hidden rounded-3xl border border-sage-600/12 bg-white p-6 shadow-[0_12px_40px_rgba(79,109,84,0.06)] transition hover:shadow-[0_20px_50px_rgba(79,109,84,0.12)] sm:p-8"
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="h-44 w-44 overflow-hidden rounded-full border-4 border-sage-100 p-1 shadow-md sm:h-52 sm:w-52">
            <img
              src={person.avatarUrl}
              alt={person.fullName}
              className="h-full w-full rounded-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          {person.role && (
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-sage-600 px-4 py-1 text-[11px] font-semibold tracking-widest text-ivory-50 uppercase shadow">
              {person.role}
            </span>
          )}
        </div>

        <p className="text-xs font-semibold tracking-[0.22em] text-sage-600 uppercase">
          {familySide}
        </p>
        <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#1F2D24] sm:text-4xl">
          {person.fullName}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#526358]">
          {person.bio}
        </p>

        <div className="mt-6 w-full rounded-2xl border border-ivory-200 bg-ivory-100/70 px-5 py-4 text-sm">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-sage-700 uppercase">
            Song Thân
          </p>
          <p className="mt-1.5 font-medium text-[#1F2D24]">{person.parents.father}</p>
          <p className="font-medium text-[#1F2D24]">{person.parents.mother}</p>
          <p className="mt-1 text-xs text-[#526358]">{person.parents.address}</p>
        </div>
      </div>
    </motion.article>
  );
}

export function CoupleSection() {
  return (
    <section id="couple" className="bg-silk-pattern py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Nhân Vật Chính"
          title="Cô Dâu & Chú Rể"
          subtitle="Hai gia đình trân trọng báo tin lễ thành hôn của hai con trước sự chứng kiến của người thân và bạn bè."
        />

        <div className="relative grid gap-8 md:grid-cols-2 lg:gap-12">
          <PersonCard person={weddingConfig.groom} familySide="Nhà Trai" delay={0} />

          {/* Huy hiệu Song Hỉ kết nối hai bên trên màn hình lớn */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:flex">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-500/60 bg-sage-600 text-ivory-50 shadow-xl">
              <DoubleHappinessIcon className="h-9 w-9 text-gold-400" />
            </div>
          </div>

          <PersonCard person={weddingConfig.bride} familySide="Nhà Gái" delay={0.12} />
        </div>
      </div>
    </section>
  );
}
