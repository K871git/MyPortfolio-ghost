import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Toolbox',    href: '#toolbox'     },
  { label: 'Process',    href: '#about'       },
  { label: 'Resume',     href: '#resume'      },
  { label: 'Contact',    href: '#contact'     },
];

const BUILT_WITH = ['Laravel · PHP', 'React · Vite', 'PostgreSQL · MySQL'];

export default function Footer({ identity, contact }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden">
      {/* Gradient top border */}
      <div
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgb(var(--c-blue)/0.3) 25%, rgb(var(--c-orange)/0.25) 75%, transparent 100%)',
        }}
      />

      {/* Subtle background — gradient fade from surface to bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, rgb(var(--c-elevated)/0.5) 0%, rgb(var(--c-bg)) 100%)',
        }}
      />

      {/* Faint dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'radial-gradient(rgb(var(--c-border)/0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* ── Main columns ── */}
      <div className="relative container-os pt-14 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">

        {/* Brand */}
        <div>
          <div
            className="font-mono text-sm tracking-widest mb-4"
            style={{
              background: 'linear-gradient(90deg, rgb(var(--c-blue)), rgb(var(--c-orange)))',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            GHOST/OS
          </div>

          <p className="text-sm text-ink font-medium mb-1">
            {identity?.name ?? 'Kishor Sanjay Gangarde'}
          </p>
          <p className="text-sm text-muted leading-relaxed mb-1">
            {identity?.role ?? 'Full-Stack Developer'}
          </p>
          <p className="text-sm text-muted/60">
            {identity?.location ?? 'Pune, India'}
          </p>

          {/* Availability pulse */}
          <div className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] text-success border border-success/20 bg-success/5 px-3 py-1.5 rounded-full">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-pulseDot absolute inline-flex h-full w-full rounded-full bg-success opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            Available for opportunities
          </div>
        </div>

        {/* Navigation */}
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted/50 block mb-5">
            Navigate
          </span>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  data-cursor="interactive"
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] text-muted hover:text-blue transition-colors duration-200"
                >
                  <span className="w-2.5 h-px bg-border/15 group-hover:w-4 group-hover:bg-blue/50 transition-all duration-200" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted/50 block mb-5">
            Connect
          </span>

          {/* Social icon buttons */}
          <div className="flex gap-2.5 mb-7">
            {contact?.github && (
              <motion.a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                data-cursor="interactive"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                className="group w-10 h-10 rounded-xl flex items-center justify-center border border-border/10 bg-elevated text-muted hover:text-ink hover:border-border/25 hover:bg-surface transition-colors duration-200"
                style={{ boxShadow: '0 2px 12px -4px rgba(0,0,0,0.3)' }}
              >
                <Github size={15} />
              </motion.a>
            )}
            {contact?.linkedin && (
              <motion.a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                data-cursor="interactive"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-border/10 bg-elevated text-muted hover:text-[#4f8cff] hover:border-blue/30 hover:bg-blue/5 transition-colors duration-200"
                style={{ boxShadow: '0 2px 12px -4px rgba(0,0,0,0.3)' }}
              >
                <Linkedin size={15} />
              </motion.a>
            )}
            {contact?.email && (
              <motion.a
                href={`mailto:${contact.email}`}
                aria-label="Email"
                data-cursor="interactive"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-border/10 bg-elevated text-muted hover:text-orange hover:border-orange/30 hover:bg-orange/5 transition-colors duration-200"
                style={{ boxShadow: '0 2px 12px -4px rgba(0,0,0,0.3)' }}
              >
                <Mail size={15} />
              </motion.a>
            )}
          </div>

          {/* Built with */}
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted/40 block mb-3">
            Built with
          </span>
          <div className="space-y-1.5">
            {BUILT_WITH.map((tech) => (
              <div key={tech} className="flex items-center gap-2 font-mono text-[11px] text-muted/60">
                <span className="w-1 h-1 rounded-full bg-blue/35 flex-shrink-0" />
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div
        className="relative border-t"
        style={{ borderColor: 'rgb(var(--c-border) / 0.06)' }}
      >
        <div className="container-os py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-muted/40">
            © {year} {identity?.name ?? 'Kishor Sanjay Gangarde'} · All rights reserved
          </span>
          <a
            href="#top"
            data-cursor="interactive"
            className="group hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-muted/40 hover:text-blue transition-colors duration-200"
          >
            Back to top
            <ArrowUpRight size={11} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
