import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { SectionHeading } from './common/SectionHeading';

export function LoveStorySection() {
  return (
    <section id="story" className="bg-silk-pattern py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Hành Trình Yêu Thương"
          title="Chuyện Tình Của Chúng Mình"
          subtitle="Từ cuộc trò chuyện tình cờ đến lời hứa trăm năm — từng cột mốc đều là kỷ niệm vô giá."
        />

        <div className="relative space-y-10 before:absolute before:top-4 before:bottom-4 before:left-4 before:w-0.5 before:bg-crimson-200 md:before:left-1/2 md:before:-translate-x-1/2">
          {weddingConfig.loveStory.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col gap-5 pl-12 md:flex-row md:items-center md:gap-10 md:pl-0 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Chấm tròn chữ Hỉ đỏ trên trục thời gian */}
                <span className="absolute top-6 left-4 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-ivory-50 bg-crimson-600 shadow md:top-1/2 md:left-1/2 md:-translate-y-1/2" />

                <div className="md:w-1/2">
                  <div className="overflow-hidden rounded-3xl border border-crimson-600/12 bg-white p-2 shadow-sm">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="aspect-[16/10] w-full rounded-2xl object-cover transition duration-500 hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className={`md:w-1/2 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                  <span className="inline-block rounded-full bg-crimson-50 px-3.5 py-1 text-xs font-semibold tracking-wider text-crimson-700 uppercase">
                    {item.date}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#2B1B1B] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6B4F4F]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
