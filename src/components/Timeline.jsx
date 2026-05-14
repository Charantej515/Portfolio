import { motion } from 'framer-motion';

const journey = [
  {
    period: "Sept 2025 - Present",
    title: "IT Associate Trainee",
    company: "DMX Tech Services, Bangalore",
    desc: "Building production-grade full stack services and scalable backend architectures. Focus on real-time components and secure enterprise systems."
  },
  {
    period: "Jan 2025 - July 2025",
    title: "Web Full Stack Training",
    company: "TAP Academy",
    desc: "Specialized in full stack development and professional software engineering principles. Learned to build complex, multi-layered applications."
  },
  {
    period: "2021 - 2025",
    title: "Bachelor of Technology (CSE)",
    company: "Kuppam Engineering College",
    desc: "Computer Science & Engineering graduate with a strong foundation in logical thinking and deveopment."
  }
];

export default function Timeline() {
  return (
    <section
      style={{
        minHeight: '100vh',
        width: '100%',
        padding: '6rem 2rem',
        position: 'relative',
        zIndex: 10,
        background: 'var(--obsidian)',
        scrollSnapAlign: 'start',
        scrollMarginTop: '15vh'
      }}
    >
      {/* Section Heading */}
      <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--lavender)', fontSize: '0.8rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
          Chronicle
        </span>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--aged-gold)', fontSize: '3rem', marginTop: '0.5rem' }}>
          Professional Journey
        </h2>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative' }}>
        {/* Central Vertical Line (Thicker, Flowing Laser Wire) */}
        <motion.div
          animate={{ backgroundPositionY: ['0%', '100%'] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: '4px', // Thicker line
            background: 'linear-gradient(to bottom, var(--obsidian), var(--lavender), var(--aged-gold), var(--obsidian))',
            backgroundSize: '100% 400%',
            transform: 'translateX(-50%)'
          }}
        />

        {journey.map((item, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={index}
              style={{
                display: 'flex',
                justifyContent: isEven ? 'flex-start' : 'flex-end',
                alignItems: 'center',
                marginBottom: '4rem',
                position: 'relative',
                width: '100%'
              }}
            >
              {/* Central Node (Offset to the side of the card) */}
              <div style={{
                position: 'absolute',
                // If card is on left (isEven), point is on left of line. If right, on right of line.
                left: isEven ? 'calc(50% - 15px)' : 'calc(50% + 15px)',
                top: '20px',
                width: '12px',
                height: '12px',
                transform: 'translateX(-50%)',
                zIndex: 2
              }}>
                <div 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    background: 'var(--aged-gold)', 
                    borderRadius: '50%',
                    boxShadow: '0 0 10px var(--aged-gold)'
                  }}
                />
              </div>

              {/* Content Card */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? -50 : 50, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: '45%',
                  background: 'var(--card-surface)',
                  border: '1px solid var(--purple-dim)',
                  borderRadius: '8px',
                  padding: '1.5rem',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                  textAlign: isEven ? 'right' : 'left'
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--lavender)', fontSize: '0.85rem' }}>
                  {item.period}
                </span>
                <h3 style={{ fontFamily: 'var(--font-sans)', color: 'var(--aged-gold)', fontSize: '1.25rem', marginTop: '0.25rem' }}>
                  {item.title}
                </h3>
                <h4 style={{ fontFamily: 'var(--font-mono)', color: 'var(--muted-slate)', fontSize: '0.9rem', marginTop: '0.1rem' }}>
                  {item.company}
                </h4>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', lineHeight: '1.6', marginTop: '1rem' }}>
                  {item.desc}
                </p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
