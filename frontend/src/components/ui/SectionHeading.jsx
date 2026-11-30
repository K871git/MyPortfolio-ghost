import { motion } from 'framer-motion';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden:   { opacity: 0, y: 18 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="max-w-2xl"
    >
      {eyebrow && (
        <motion.div variants={item} className="flex items-center gap-3 mb-5">
          {/* Terminal prompt — gradient */}
          <span
            className="font-mono text-xs select-none"
            aria-hidden="true"
            style={{
              background: 'linear-gradient(90deg, rgb(var(--c-blue)), rgb(var(--c-orange) / 0.8))',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >❯_</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted/70">{eyebrow}</span>
          {/* Gradient separator */}
          <span
            className="h-px flex-1 max-w-28"
            style={{
              background: 'linear-gradient(90deg, rgb(var(--c-blue) / 0.35) 0%, rgb(var(--c-orange) / 0.15) 60%, transparent 100%)',
            }}
          />
        </motion.div>
      )}

      {title && (
        <motion.div variants={item}>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-[1.1]">
            {title}
          </h2>
          {/* Gradient accent bar under title */}
          <div
            className="mt-4 h-[2px] w-16 rounded-full"
            style={{
              background: 'linear-gradient(90deg, rgb(var(--c-blue)) 0%, rgb(var(--c-orange) / 0.6) 100%)',
            }}
          />
        </motion.div>
      )}

      {description && (
        <motion.p variants={item} className="text-muted text-lg mt-5 leading-relaxed max-w-xl">
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
