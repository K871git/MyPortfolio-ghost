import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDownRight } from 'lucide-react';

const PROFILE_IMAGE_PATH = '/profile1.jpeg';

const STATS = [
  { value: '2.5+', label: 'yrs exp'  },
  { value: '15+',  label: 'APIs'     },
  { value: '20+',  label: 'modules'  },
];

/* Core tech stack shown in hero */
const TECH_CHIPS = [
  { name: 'Laravel',    dot: '#ff5a1a' },
  { name: 'React',      dot: '#61dafb' },
  { name: 'PHP',        dot: '#8892bf' },
  { name: 'PostgreSQL', dot: '#4f8cff' },
  { name: 'MySQL',      dot: '#00979d' },
  { name: 'REST APIs',  dot: '#3ddc84' },
  { name: 'Docker',     dot: '#0db7ed' },
];

const TERMINAL_LINES = [
  { prompt: true,  text: 'whoami'              },
  { prompt: false, text: 'kishor.gangarde',  color: 'text-blue'    },
  { prompt: true,  text: 'git status'          },
  { prompt: false, text: '◉ Open for opportunities', color: 'text-success' },
  { prompt: true,  text: 'stack --primary'     },
  { prompt: false, text: 'Laravel · React · PG', color: 'text-orange' },
];

/* ── Animated social icon ─────────────────────────────────────────── */
function SocialIcon({ href, label, Icon, hoverColor, pingColor, external = false }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      data-cursor="interactive"
      aria-label={label}
      className="relative flex flex-col items-center gap-1"
      whileHover={{ scale: 1.3, y: -7 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 480, damping: 18 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            key="ping"
            className="absolute rounded-full pointer-events-none"
            style={{ inset: -8, background: pingColor }}
            initial={{ scale: 0.4, opacity: 0.8 }}
            animate={{ scale: 3.2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>
      <span style={{ color: hovered ? hoverColor : 'rgb(var(--c-muted))', transition: 'color 0.18s ease', display: 'flex' }}>
        <Icon size={20} />
      </span>
      <motion.span
        className="font-mono text-[9px] uppercase tracking-widest"
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 5 }}
        transition={{ duration: 0.16 }}
        style={{ color: hoverColor }}
      >
        {label}
      </motion.span>
    </motion.a>
  );
}

/* ── Profile photo with orbit ring ───────────────────────────────── */
function ProfilePhoto() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
      className="relative mx-auto mb-8"
      style={{ width: 176, height: 176 }}
    >
      {/* Outer orbit ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute pointer-events-none"
        style={{ inset: -18, border: '1px dashed rgb(var(--c-blue) / 0.2)', borderRadius: '50%' }}
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
          style={{ background: 'rgb(var(--c-blue))', boxShadow: '0 0 10px 3px rgb(var(--c-blue) / 0.6)' }}
        />
      </motion.div>

      {/* Inner pulse ring */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ inset: -5, border: '1px solid rgb(var(--c-blue) / 0.18)', borderRadius: '50%' }}
        animate={{ opacity: [0.5, 1, 0.5], scale: [0.98, 1.02, 0.98] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Photo */}
      <div
        className="w-full h-full rounded-full"
        style={{
          backgroundImage: `url('${PROFILE_IMAGE_PATH}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: '#2a2a2a',
          boxShadow: '0 12px 48px -12px rgba(0,0,0,0.65), 0 0 0 1px rgb(var(--c-blue) / 0.1)',
        }}
      />

      {/* Ambient glow */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{ inset: -14, boxShadow: '0 0 55px 10px rgb(var(--c-blue) / 0.1)', borderRadius: '50%' }}
      />

      {/* Online badge */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.9, type: 'spring', stiffness: 300, damping: 18 }}
        className="absolute bottom-1.5 right-1.5 w-8 h-8 rounded-full flex items-center justify-center"
        style={{ background: 'rgb(var(--c-bg))', border: '2px solid rgb(var(--c-bg))' }}
      >
        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-elevated">
          <span className="animate-pulseDot absolute inline-flex h-3 w-3 rounded-full bg-success opacity-60" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ── Floating terminal (lg+ only) ────────────────────────────────── */
function FloatingTerminal() {
  return (
    <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 right-6 xl:right-12 z-10 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.6, duration: 0.7, ease: 'easeOut' }}
      >
        <div
          className="glass-panel rounded-xl p-4 w-[210px] font-mono text-[11px]"
          style={{ animation: 'floatY 5s ease-in-out infinite' }}
        >
          <div className="flex items-center gap-1.5 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
            <span className="ml-auto text-muted text-[10px] opacity-60">ghost~</span>
          </div>
          {TERMINAL_LINES.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.0 + i * 0.26, duration: 0.3 }}
              className="mb-1.5"
            >
              {line.prompt ? (
                <div className="text-muted"><span className="text-blue mr-1.5">❯</span>{line.text}</div>
              ) : (
                <div className={`pl-4 ${line.color ?? 'text-muted'}`}>{line.text}</div>
              )}
            </motion.div>
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4.8 }}
            className="inline-block text-blue animate-blink"
          >█</motion.span>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Stats strip ─────────────────────────────────────────────────── */
function StatsRow() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.0, duration: 0.5 }}
      className="flex flex-wrap items-center justify-center gap-5 sm:gap-10 mt-10 pt-7 border-t border-border/10"
    >
      {STATS.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 + i * 0.08 }}
          className="flex flex-col items-center gap-0.5"
        >
          <span
            className="font-display text-2xl sm:text-3xl font-semibold"
            style={{
              background: 'linear-gradient(135deg, rgb(var(--c-blue)) 0%, rgb(var(--c-orange)) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >{s.value}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{s.label}</span>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="flex items-center gap-2 font-mono text-xs text-success px-3 py-1.5 rounded-full border border-success/25 bg-success/5"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-pulseDot absolute inline-flex h-full w-full rounded-full bg-success" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-success" />
        </span>
        available
      </motion.div>
    </motion.div>
  );
}

/* ── Main Hero ───────────────────────────────────────────────────── */
export default function Hero({ identity, contact }) {
  /* Split "Kishor Sanjay Gangarde" → ["Kishor Sanjay", "Gangarde"] */
  const parts = identity.name?.split(' ') ?? ['', ''];
  const firstName = parts.slice(0, -1).join(' ');
  const lastName  = parts.at(-1) ?? '';

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-32"
    >
      {/* Radial hero glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 40%, rgb(var(--c-blue) / 0.07) 0%, transparent 70%)',
        }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgb(var(--c-border) / 0.07) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* ── Content column ── */}
      <div className="container-os relative z-10 w-full text-center">

        {/* System badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted px-4 py-1.5 rounded-full border border-border/15 bg-surface/50 mb-7"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue animate-pulse" />
          <span style={{
            background: 'linear-gradient(90deg, rgb(var(--c-blue)), rgb(var(--c-orange)))',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>Portfolio</span>
          · Full-Stack Developer
          <span className="w-1.5 h-1.5 rounded-full bg-orange" />
        </motion.div>

        {/* Photo */}
        <ProfilePhoto />

        {/* Role + location pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="inline-flex flex-wrap justify-center gap-2 mb-5"
        >
          {[identity.role, identity.location].filter(Boolean).map((item) => (
            <span
              key={item}
              className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-blue px-3 py-1 rounded-full border border-blue/20 bg-blue/5"
            >
              {item}
            </span>
          ))}
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-orange px-3 py-1 rounded-full border border-orange/20 bg-orange/5">
            2.5+ Years
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-semibold leading-[1.05] tracking-tight"
        >
          <span className="text-ink">{firstName} </span>
          <span
            style={{
              background: 'linear-gradient(135deg, rgb(var(--c-blue)) 0%, rgb(var(--c-orange)) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {lastName}
          </span>
        </motion.h1>

        {/* Intro paragraph — specific, honest, compelling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          className="mt-5 max-w-xl mx-auto px-4 space-y-1.5"
        >
          <p className="text-ink font-medium text-base sm:text-lg">
            Backend-first full-stack developer.
          </p>
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            I build Laravel APIs, design PostgreSQL schemas, and wire up React
            interfaces from scratch — all the way from architecture to production deploy.
          </p>
        </motion.div>

        {/* Tech stack chips */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 flex gap-2 justify-center flex-wrap px-4"
        >
          {TECH_CHIPS.map(({ name, dot }) => (
            <span
              key={name}
              className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wide text-muted px-2.5 py-1 rounded-md border border-border/10 bg-elevated hover:border-blue/25 hover:text-ink transition-colors duration-200"
            >
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: dot }} />
              {name}
            </span>
          ))}
        </motion.div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62 }}
          className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 px-4"
        >
          <a href="#projects" data-cursor="interactive" className="btn btn-primary w-full sm:w-auto group">
            View Projects
            <ArrowDownRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
          <a href="#contact" data-cursor="interactive" className="btn btn-secondary w-full sm:w-auto">
            Connect
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.76 }}
          className="mt-8 flex items-center justify-center gap-5"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-border/15" />
          <div className="flex items-center gap-7">
            {contact?.github && (
              <SocialIcon
                href={contact.github} label="github" Icon={Github}
                hoverColor="#e2e8f0" pingColor="rgba(226,232,240,0.14)" external
              />
            )}
            {contact?.linkedin && (
              <SocialIcon
                href={contact.linkedin} label="linkedin" Icon={Linkedin}
                hoverColor="#4f8cff" pingColor="rgba(79,140,255,0.18)" external
              />
            )}
            {contact?.email && (
              <SocialIcon
                href={`mailto:${contact.email}`} label="email" Icon={Mail}
                hoverColor="#ff8a00" pingColor="rgba(255,138,0,0.18)"
              />
            )}
          </div>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-border/15" />
        </motion.div>

        {/* Stats */}
        <StatsRow />
      </div>

      {/* Floating terminal */}
      <FloatingTerminal />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted pointer-events-none"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] opacity-60">scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-7 bg-gradient-to-b from-muted/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
