import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const RADIUS       = 19;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScrollToTop() {
  const [visible,  setVisible]  = useState(false);
  const [progress, setProgress] = useState(0);
  const [hovered,  setHovered]  = useState(false);
  const arrowAnim = useAnimation();

  useEffect(() => {
    const onScroll = () => {
      const doc   = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? Math.min(window.scrollY / total, 1) : 0);
      setVisible(window.scrollY > window.innerHeight * 0.45);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Arrow shoots up, re-enters from below */
  const onHoverStart = async () => {
    setHovered(true);
    await arrowAnim.start({ y: -22, opacity: 0, transition: { duration: 0.18, ease: 'easeIn' } });
    arrowAnim.set({ y: 12, opacity: 0 });
    arrowAnim.start({ y: 0, opacity: 1, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } });
  };

  const onHoverEnd = () => setHovered(false);

  const offset = CIRCUMFERENCE * (1 - progress);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="stt"
          initial={{ opacity: 0, scale: 0.4, y: 24 }}
          animate={{ opacity: 1, scale: 1,   y: 0  }}
          exit={{ opacity: 0, scale: 0.4, y: 24 }}
          transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          whileTap={{ scale: 0.88 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          onHoverStart={onHoverStart}
          onHoverEnd={onHoverEnd}
          data-cursor="interactive"
          aria-label="Back to top"
          className="fixed bottom-6 right-5 sm:right-6 z-50 w-12 h-12 flex items-center justify-center"
        >
          {/* Neon outer glow — blooms on hover */}
          <motion.span
            className="absolute inset-0 rounded-full pointer-events-none"
            animate={{
              boxShadow: hovered
                ? '0 0 0 2px rgba(79,140,255,0.3), 0 0 18px 4px rgba(79,140,255,0.3), 0 0 44px 12px rgba(79,140,255,0.12)'
                : '0 0 0 0px rgba(79,140,255,0)',
            }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
          />

          {/* Expanding ping ring on hover */}
          <AnimatePresence>
            {hovered && (
              <motion.span
                key="ping"
                className="absolute rounded-full pointer-events-none"
                style={{ inset: -3, background: 'rgba(79,140,255,0.18)' }}
                initial={{ scale: 0.7, opacity: 0.9 }}
                animate={{ scale: 2.2, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              />
            )}
          </AnimatePresence>

          {/* SVG progress arc */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 48 48"
            style={{ transform: 'rotate(-90deg)' }}
          >
            <circle cx="24" cy="24" r={RADIUS}
              fill="none" stroke="rgb(var(--c-border) / 0.1)" strokeWidth="2"
            />
            <motion.circle cx="24" cy="24" r={RADIUS}
              fill="none" strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
              animate={{
                stroke:      hovered ? 'rgba(79,140,255,1)' : 'rgba(79,140,255,0.65)',
                strokeWidth: hovered ? 2.5 : 2,
              }}
              transition={{ duration: 0.25 }}
              style={{ transition: 'stroke-dashoffset 0.1s linear' }}
            />
          </svg>

          {/* Inner glass face */}
          <motion.span
            className="relative w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden"
            animate={{
              background: hovered
                ? 'linear-gradient(145deg, rgba(79,140,255,0.28) 0%, rgba(79,140,255,0.08) 100%)'
                : 'rgb(var(--c-surface) / 0.88)',
              borderColor: hovered ? 'rgba(79,140,255,0.65)' : 'rgb(var(--c-border) / 0.14)',
            }}
            transition={{ duration: 0.25 }}
            style={{
              border: '1px solid',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              boxShadow: hovered
                ? '0 4px 24px -4px rgba(0,0,0,0.5), inset 0 1px 0 rgba(79,140,255,0.4)'
                : '0 4px 24px -4px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
            }}
          >
            {/* Arrow with shoot animation */}
            <motion.span animate={arrowAnim} className="flex">
              <motion.span
                animate={{ color: hovered ? '#4f8cff' : 'rgb(var(--c-muted))' }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                <ArrowUp size={15} strokeWidth={hovered ? 2.5 : 2} />
              </motion.span>
            </motion.span>
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
