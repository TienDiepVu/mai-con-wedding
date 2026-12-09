import { motion } from 'framer-motion';
import { DoubleHappinessIcon } from './DoubleHappinessIcon';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      <div className="mb-3 flex items-center justify-center gap-3">
        <span
          className={`h-px w-8 ${light ? 'bg-gold-400/50' : 'bg-crimson-600/30'}`}
        />
        <DoubleHappinessIcon
          className={`h-5 w-5 ${light ? 'text-gold-400' : 'text-crimson-600'}`}
        />
        <span
          className={`h-px w-8 ${light ? 'bg-gold-400/50' : 'bg-crimson-600/30'}`}
        />
      </div>

      <p
        className={`text-xs font-semibold tracking-[0.26em] uppercase ${
          light ? 'text-gold-400' : 'text-crimson-600'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl ${
          light ? 'text-ivory-50' : 'text-[#2B1B1B]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-sm leading-relaxed sm:text-base ${
            light ? 'text-ivory-200/85' : 'text-[#6B4F4F]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
