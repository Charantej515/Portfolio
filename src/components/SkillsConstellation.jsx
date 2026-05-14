import { motion } from 'framer-motion';

const skillsData = {
  Frontend: ["React", "HTML · CSS", "JavaScript"],
  Backend: ["Django", "Django REST", "Java"],
  "AI & Machine Learning": ["RAG", "Generative AI (Gemini)", "NLP", "Machine Learning"],
  Infrastructure: ["Docker", "Redis", "RabbitMQ", "WebSocket"],
  Protocols: ["REST APIs", "Microservices", "System Design", "PostgreSQL"]
};

export default function SkillsConstellation() {
  const categories = Object.keys(skillsData);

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
        scrollMarginTop: '15vh',
        overflow: 'hidden'
      }}
    >
      {/* Section Heading */}
      <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--lavender)', fontSize: '0.8rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
          Expertise
        </span>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--aged-gold)', fontSize: '3rem', marginTop: '0.5rem' }}>
          Skills Constellation
        </h2>
      </div>

      {/* Skills Grid - 5 Cards in a row */}
      <div style={{ 
        maxWidth: '1600px', 
        margin: '0 auto', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(5, 1fr)', 
        gap: '1.5rem',
        position: 'relative',
        justifyContent: 'center'
      }}>
        {categories.map((category, index) => (
          <motion.div
            key={category}
            // Continuous floating animation
            animate={{ 
              y: [0, -15, 0],
              rotateZ: [0, index % 2 === 0 ? 1 : -1, 0]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 4 + index, // Different speeds for each panel
              ease: "easeInOut" 
            }}
            // Removed initial and whileInView to prevent disappearing/appearing effect
            style={{
              background: 'var(--card-surface)',
              border: '1px solid var(--purple-dim)',
              borderRadius: '12px',
              padding: '2rem',
              boxShadow: '0 15px 35px rgba(0,0,0,0.3)',
              backdropFilter: 'blur(10px)',
              position: 'relative'
            }}
          >
            {/* Corner Accents */}
            <div style={{ position: 'absolute', top: '10px', left: '10px', width: '10px', height: '10px', borderLeft: '2px solid var(--lavender)', borderTop: '2px solid var(--lavender)' }} />
            <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '10px', height: '10px', borderRight: '2px solid var(--aged-gold)', borderBottom: '2px solid var(--aged-gold)' }} />

            <h3 style={{ 
              fontFamily: 'var(--font-mono)', 
              color: 'var(--aged-gold)', 
              fontSize: '1.2rem', 
              marginBottom: '1.5rem',
              textAlign: 'center',
              letterSpacing: '0.1em'
            }}>
              {category.toUpperCase()}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {skillsData[category].map((skill, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05, x: 5, borderColor: 'var(--lavender)' }}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(123, 95, 214, 0.2)',
                    borderRadius: '4px',
                    padding: '0.75rem 1rem',
                    color: 'var(--lavender)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    transition: 'border-color 0.3s ease, background 0.3s ease'
                  }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Animation: Infinity Loop (Continuous Learning) */}
      <div style={{ 
        marginTop: '6rem', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}>
        <style>{`
          @keyframes moveParticle {
            0% { offset-distance: 0%; }
            100% { offset-distance: 100%; }
          }
        `}</style>

        <div style={{ position: 'relative', width: '300px', height: '150px', transform: 'scale(1.3)', transformOrigin: 'center', marginBottom: '2rem' }}>
          {/* SVG Infinity Path */}
          <svg width="300" height="150" viewBox="0 0 200 100" style={{ position: 'absolute', top: 0, left: 0 }}>
            <path 
              d="M 100,50 C 140,10 180,30 180,50 C 180,70 140,90 100,50 C 60,10 20,30 20,50 C 20,70 60,90 100,50 Z" 
              fill="none" 
              stroke="var(--purple-dim)" 
              strokeWidth="2"
              strokeDasharray="4,4"
              opacity="0.6"
            />
            {/* The Moving Particle */}
            <circle 
              r="5" 
              fill="var(--aged-gold)" 
              style={{ 
                offsetPath: "path('M 100,50 C 140,10 180,30 180,50 C 180,70 140,90 100,50 C 60,10 20,30 20,50 C 20,70 60,90 100,50 Z')", 
                animation: "moveParticle 4s linear infinite",
                boxShadow: '0 0 10px var(--aged-gold)'
              }} 
            />
          </svg>

          {/* Text inside Left Loop */}
          <div style={{ 
            position: 'absolute', 
            left: '25%', 
            top: '50%', 
            transform: 'translate(-50%, -50%)',
            fontFamily: 'var(--font-mono)',
            color: 'var(--lavender)',
            fontSize: '0.75rem',
            letterSpacing: '0.1em',
            pointerEvents: 'none'
          }}>
            CONTINUOUS
          </div>

          {/* Text inside Right Loop */}
          <div style={{ 
            position: 'absolute', 
            left: '75%', 
            top: '50%', 
            transform: 'translate(-50%, -50%)',
            fontFamily: 'var(--font-mono)',
            color: 'var(--aged-gold)',
            fontSize: '0.75rem',
            letterSpacing: '0.1em',
            pointerEvents: 'none'
          }}>
            LEARNING
          </div>
        </div>

        <p style={{ 
          marginTop: '1rem', 
          fontFamily: 'var(--font-mono)', 
          color: 'var(--muted-slate)', 
          fontSize: '0.8rem',
          letterSpacing: '0.2em'
        }}>
          // NEVER ENDING GROWTH
        </p>
      </div>
    </section>
  );
}
