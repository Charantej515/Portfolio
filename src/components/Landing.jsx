import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import CodeRainCanvas from './CodeRain.jsx';

export default function Landing() {
  const containerRef = useRef(null);

  // We track scroll progress exactly while the element is sticky
  // "start start" -> Top of container hits top of screen
  // "end end" -> Bottom of container hits bottom of screen (sticky phase ends)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // The text starts normal (scale 1), and as user scrolls, it shrinks (scale 0.4)
  const nameScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.4]);

  // It moves UPWARDS out of the frame creating a triangle retreat effect
  const nameY = useTransform(scrollYProgress, [0, 0.8], ["-50%", "-150%"]);

  // Fades out entirely into the darkness perfectly synced with the scroll
  const nameOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0, 0]);

  // Underline and subtitle fade out slightly earlier
  const secondaryOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [1, 0, 0]);

  return (
    <section
      ref={containerRef}
      style={{ height: '200vh', position: 'relative' }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          // Transparent so the global code rain shows through
          background: 'transparent'
        }}
      >
        <CodeRainCanvas />
        <motion.div
          style={{
            scale: nameScale,
            opacity: nameOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'absolute',
            top: '50%',
            left: '50%',
            x: '-50%',
            y: nameY,
            width: '100%',
            // Set transform origin perfectly center so it zooms right past the camera
            transformOrigin: '50% 50%'
          }}
        >
          {/* Intro Sequence Animation */}
          <motion.h1
            initial={{ scale: 0.8, opacity: 0, filter: 'blur(20px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(3rem, 10vw, 8rem)',
              color: 'var(--lavender)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              marginBottom: '1rem',
              textAlign: 'center',
              whiteSpace: 'nowrap'
            }}
          >
            CHARAN TEJ S
          </motion.h1>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.6, delay: 1.8, ease: 'easeOut' }}
            style={{
              height: '2px',
              background: 'var(--aged-gold)',
              marginBottom: '1.5rem',
              maxWidth: '400px',
              opacity: secondaryOpacity
            }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 2.2 }}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: 'var(--muted-slate)',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              opacity: secondaryOpacity
            }}
          >
            IT ASSOCIATE TRAINEE
          </motion.p>

          <motion.a
            href="/resume.pdf"
            download
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 2.5 }}
            whileHover={{ scale: 1.05, background: 'var(--aged-gold)', color: 'var(--obsidian)' }}
            whileTap={{ scale: 0.95 }}
            style={{
              marginTop: '2rem',
              padding: '0.75rem 1.5rem',
              background: 'transparent',
              border: '1px solid var(--aged-gold)',
              color: 'var(--aged-gold)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              cursor: 'pointer',
              borderRadius: '4px',
              transition: 'all 0.3s ease'
            }}
          >
            Download Resume
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 3.2 }}
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            opacity: secondaryOpacity,
            zIndex: 10
          }}
        >
          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--muted-slate)' }}>Scroll to know more</span>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--muted-slate), transparent)' }} />
        </motion.div>
      </div>
    </section>
  );
}
