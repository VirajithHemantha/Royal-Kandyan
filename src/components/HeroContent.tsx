import React from 'react';
import { motion, MotionConfig } from 'motion/react';
import './HeroContent.css';
import { ChevronDown } from 'lucide-react';
import { useParams, useSearchParams } from 'react-router-dom';

const GOLD = '#b8863b';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: 'easeOut' as const },
});

/* Ornamental mandala ring drawn in SVG (gold line-art) */
const Mandala: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
    <g fill="none" stroke={GOLD} strokeWidth="0.6">
      <circle cx="100" cy="100" r="96" />
      <circle cx="100" cy="100" r="90" strokeDasharray="1 3" />
      <circle cx="100" cy="100" r="70" />
      {Array.from({ length: 24 }).map((_, i) => (
        <path key={i} d="M100 10 C108 30 108 40 100 52 C92 40 92 30 100 10Z" transform={`rotate(${i * 15} 100 100)`} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={`c${i}`} cx="100" cy="24" r="2" transform={`rotate(${i * 30 + 7.5} 100 100)`} />
      ))}
    </g>
  </svg>
);

const Sparkle: React.FC<{ style: React.CSSProperties; delay: number }> = ({ style, delay }) => (
  <motion.span
    className="absolute block w-1.5 h-1.5 rounded-full bg-[#e8c27a]"
    style={{ boxShadow: '0 0 8px 2px rgba(232,194,122,0.7)', ...style }}
    animate={{ opacity: [0, 1, 0], scale: [0.4, 1.2, 0.4] }}
    transition={{ duration: 3, repeat: Infinity, delay, ease: 'easeInOut' }}
  />
);

export const HeroContent: React.FC = () => {
  const { guestName } = useParams();
  const [searchParams] = useSearchParams();
  const prefix = searchParams.get('prefix');
  const name = searchParams.get('guest')?.trim();
  const guest = guestName || (name && (prefix === 'Family' ? name + ' and Family' : [prefix, name].filter(Boolean).join(' ')));

  return (
    <MotionConfig reducedMotion="user"><section
      aria-label="Hero — Save the Date"
      className="invitation-hero relative min-h-[100dvh] overflow-hidden"
      style={{ backgroundColor: '#f3e3c8' }}
    >
      {/* Continues the intro: the scene opens out from the door-shaped arch */}
      <motion.img
        src="/couple/hero-bg.webp"
        alt="Sanuri and Thenuka at the golden mandap"
        fetchPriority="high"
        className="hero-art absolute inset-0 w-full h-full object-cover object-bottom"
        initial={{ clipPath: 'inset(28% 17% 7% 17% round 48% 48% 0 0)', scale: 1.08, filter: 'brightness(1.5)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 0% 0% 0 0)', scale: 1, filter: 'brightness(1)' }}
        transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
      />

      {/* Ivory light bloom, like stepping through the opened doors */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-30 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 55%, #fffdf6 0%, #fbf1de 40%, #f3e3cc00 75%)' }}
        initial={{ opacity: 1, scale: 0.6 }}
        animate={{ opacity: 0, scale: 1.8 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
      />

      {/* Soft top glow so text reads on the image */}
      <div aria-hidden="true" className="hero-glow absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-[#fbf1de]/90 via-[#fbf1de]/60 to-transparent pointer-events-none" />

      {/* Twinkling sparkles */}
      <Sparkle style={{ top: '18%', left: '12%' }} delay={1.5} />
      <Sparkle style={{ top: '30%', right: '14%' }} delay={2.2} />
      <Sparkle style={{ top: '44%', left: '20%' }} delay={3} />
      <Sparkle style={{ top: '12%', right: '28%' }} delay={3.6} /> 

      <div className="invitation-copy">
        <motion.div {...fadeUp(1)} className="invitation-heading">
          <svg viewBox="0 0 180 34" fill="none" stroke="currentColor" aria-hidden="true">
            <motion.path d="M2 20h62m52 0h62M42 20q15 0 22-9m52 0q7 9 22 9" strokeWidth=".8"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.1, duration: 1.6, ease: 'easeInOut' }}/>
            <path d="M28 20l-5-3-5 3 5 3zm124 0 5-3 5 3-5 3z" fill="currentColor"/>
            <g strokeWidth="1.6">
              <circle cx="83" cy="20" r="11"/><circle cx="97" cy="20" r="11"/>
              <path d="M78 5l3-3h4l3 3-5 5z"/>
            </g>
          </svg>
          Wedding Invitation
        </motion.div>
        <motion.p {...fadeUp(1.25)} className="invitation-message">
          {guest && <strong>Dear {guest},</strong>}
          You are warmly invited to celebrate<br />the wedding of
        </motion.p>
        <h1 className="invitation-names" aria-label="Thenuka & Sanuri">
          {'Thenuka'.split('').map((c, i) => (
            <motion.i key={'t' + i} className="name-char" initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 1.6 + i * 0.07, duration: 0.7 }}>{c}</motion.i>
          ))}{' '}
          <motion.span initial={{ opacity: 0, scale: 0.4, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 2.15, duration: 0.8, ease: 'backOut' }} style={{ display: 'inline-block' }}>&amp;</motion.span>{' '}
          {'Sanuri'.split('').map((c, i) => (
            <motion.i key={'s' + i} className="name-char" initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 2.3 + i * 0.07, duration: 0.7 }}>{c}</motion.i>
          ))}
        </h1>
        <motion.div {...fadeUp(3)} className="invitation-families">
          <p><em>Son of</em> Mr. &amp; Mrs. Rajapaksha</p>
          <p><em>Daughter of</em> Mr. &amp; Mrs. Rathnayake</p>
        </motion.div>
        <motion.time {...fadeUp(3.25)} dateTime="2027-08-15" className="invitation-date">
          <span className="date-side left">Sunday</span>
          <span className="date-medal"><b>15</b><small>2027</small></span>
          <span className="date-side right">August</span>
        </motion.time>
      </div>
      <motion.button type="button" className="hero-scroll" aria-label="Scroll to wedding details"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6 }}
        onClick={event => event.currentTarget.closest('section')?.nextElementSibling?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        })}>
        <ChevronDown size={22} />
      </motion.button>
    </section></MotionConfig>
  );
};
