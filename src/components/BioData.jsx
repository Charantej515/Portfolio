import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const terminalLines = [
  { type: 'command', text: 'whoami' },
  { type: 'response', text: 'Charan Tej S | IT Associate Trainee' },
  { type: 'command', text: 'cat current_role.txt' },
  { type: 'response', text: 'IT Associate Trainee @ DMX Tech\nPreviously: Software Developer Trainee @ TAP Academy' },
  { type: 'command', text: 'cat education.txt' },
  { type: 'response', text: 'B.Tech in Computer Science & Engineering (2021 - 2025)\nKuppam Engineering College' },
  { type: 'command', text: './execute_mindset.sh' },
  { type: 'response', text: '> Constant learning...\n> Building high-fidelity, physics-driven web applications.\n> Shipping systems that do not need babysitting.' }
];

export default function BioData() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });
  const [displayedLines, setDisplayedLines] = useState([]);

  useEffect(() => {
    if (!isInView) return;

    let isMounted = true;
    let activeTimer = null;
    let index = 0;

    // Reset sequence safely
    setDisplayedLines([]);

    const runSequence = () => {
      if (!isMounted || index >= terminalLines.length) return;

      const currentLine = terminalLines[index];
      // Push line with a unique ID to prevent React key recycling bugs
      setDisplayedLines(prev => [...prev, { ...currentLine, id: Math.random().toString() }]);

      const delay = currentLine.type === 'command' ? 800 : 1500;
      index++;

      activeTimer = setTimeout(runSequence, delay);
    };

    activeTimer = setTimeout(runSequence, 1000);

    return () => {
      isMounted = false;
      clearTimeout(activeTimer);
    };
  }, [isInView]);

  return (
    <section
      ref={containerRef}
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        position: 'relative',
        zIndex: 10,
        background: 'var(--obsidian)', // Ensure it covers the void
        scrollSnapAlign: 'start', // This acts as the "brake"
        scrollMarginTop: '15vh' // Delays the snap point
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '800px',
          background: 'var(--card-surface)',
          borderRadius: '12px',
          border: '1px solid var(--purple-dim)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(123, 95, 214, 0.1)',
          overflow: 'hidden',
          fontFamily: 'var(--font-mono)'
        }}
      >
        {/* Terminal Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.5rem 1rem',
            background: '#1E1E1E',
            borderBottom: '1px solid #333'
          }}
        >
          <div style={{ fontSize: '0.8rem', color: '#888', flex: 1 }}></div>
          <div style={{ fontSize: '0.85rem', color: '#BBB', fontWeight: 'bold', letterSpacing: '0.05em' }}>
            charantej@info:~
          </div>
          <div style={{ display: 'flex', gap: '15px', flex: 1, justifyContent: 'flex-end', color: '#888', fontSize: '0.8rem' }}>
            <span style={{ cursor: 'pointer' }}>_</span>
            <span style={{ cursor: 'pointer' }}>□</span>
            <span style={{ cursor: 'pointer' }}>×</span>
          </div>
        </div>

        <div style={{ padding: '2rem', minHeight: '400px', color: 'var(--lavender)' }}>
          {displayedLines.map((line) => (
            <motion.div
              key={line.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ marginBottom: '1.5rem', whiteSpace: 'pre-line', lineHeight: '1.6' }}
            >
              {line.type === 'command' ? (
                <div>
                  <span style={{ color: 'var(--accent-green)' }}>admin@charantej</span>
                  <span style={{ color: 'var(--muted-slate)' }}>:</span>
                  <span style={{ color: 'var(--accent-cyan)' }}>~</span>
                  <span style={{ color: 'var(--muted-slate)' }}>$ </span>
                  <Typewriter text={line.text} speed={50} />
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.2 }}
                  style={{ color: 'var(--muted-slate)', marginTop: '0.5rem', paddingLeft: '1rem', borderLeft: '2px solid var(--purple-dim)' }}
                >
                  {line.text}
                </motion.div>
              )}
            </motion.div>
          ))}

          {/* Blinking Cursor */}
          {isInView && (
            <motion.div
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              style={{
                display: 'inline-block',
                width: '10px',
                height: '1.2em',
                background: 'var(--lavender)',
                verticalAlign: 'middle',
                marginLeft: '8px'
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
}

// Helper component for safe typewriter effect
function Typewriter({ text, speed = 50 }) {
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    setCharIndex(0); // reset when text changes

    const interval = setInterval(() => {
      setCharIndex(prev => {
        if (prev < text.length) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  // Derive displayed text purely from the master string to avoid concatenation bugs
  return <span>{text.substring(0, charIndex)}</span>;
}
