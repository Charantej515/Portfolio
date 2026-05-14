import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const certifications = [
  { title: "Web Full Stack", issuer: "TAP Academy", date: "2025", skills: "Spring Boot · React · SQL", file: "/certificates/TAP Academy Cert.pdf" },
  { title: "Java (Basic)", issuer: "HackerRank", date: "2024", skills: "Algorithmic Logic · Core Java", file: "/certificates/java_basic certificate.pdf" },
  { title: "Web Development", issuer: "IBM EdX", date: "2024", skills: "Frontend · UX Principles", file: "/certificates/Edx Web Development.jpg" },
  { title: "SQL Foundations", issuer: "IBM EdX", date: "2024", skills: "Database Design · Queries", file: "/certificates/Edx SQL.jpg" },
  { title: "Data Analysis", issuer: "NPTEL", date: "2023", skills: "Statistical Modeling", file: "/certificates/NPTEL DADM.jpg" },
  { title: "Cloud Computing", issuer: "NPTEL", date: "2023", skills: "Distributed Systems", file: "/certificates/NPTEL Cloud Computing.jpg" },
  { title: "Python Dev", issuer: "Octanet", date: "2023", skills: "Automation · Scripting", file: "/certificates/Octanet Python development.jpg" },
  { title: "Web Basics", issuer: "Octanet", date: "2023", skills: "HTML5 · CSS3 · JS Essentials", file: "/certificates/Octanet Web Develpment.jpg" }
];

export default function Certifications() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalFile, setModalFile] = useState(null);

  const currentFile = certifications[activeIdx].file;
  const isPdf = currentFile.toLowerCase().endsWith('.pdf');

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
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--lavender)', fontSize: '0.8rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
          Credentials
        </span>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--aged-gold)', fontSize: '3rem', marginTop: '0.5rem' }}>
          Certifications Vault
        </h2>
      </div>

      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        display: 'grid', 
        gridTemplateColumns: '1fr 1.2fr', 
        gap: '4rem',
        alignItems: 'center'
      }}>
        {/* Left Side: Interactive List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {certifications.map((cert, index) => (
            <div
              key={index}
              onMouseEnter={() => setActiveIdx(index)}
              style={{
                padding: '0.75rem 1rem',
                borderBottom: '1px solid rgba(123, 95, 214, 0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: activeIdx === index ? 'rgba(123, 95, 214, 0.05)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <span style={{ 
                fontFamily: 'var(--font-mono)', 
                color: activeIdx === index ? 'var(--aged-gold)' : 'var(--muted-slate)',
                fontSize: '0.9rem'
              }}>
                0{index + 1}.
              </span>
              <div>
                <h3 style={{ 
                  fontFamily: 'var(--font-sans)', 
                  color: activeIdx === index ? 'var(--lavender)' : 'rgba(255,255,255,0.7)', 
                  fontSize: '1rem',
                  fontWeight: activeIdx === index ? 600 : 400,
                  transition: 'color 0.3s ease'
                }}>
                  {cert.title}
                </h3>
                <span style={{ color: 'var(--muted-slate)', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                  {cert.issuer}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: File Display & Details */}
        <div style={{ 
          height: '500px', 
          background: 'var(--card-surface)', 
          border: '1px solid var(--purple-dim)', 
          borderRadius: '12px',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
        }}>
          
          {/* File Preview Area */}
          <div style={{ 
            height: '250px', 
            background: 'rgba(0,0,0,0.2)', 
            borderRadius: '8px', 
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(255,255,255,0.05)'
          }}>
            {isPdf ? (
              <embed 
                src={currentFile} 
                type="application/pdf" 
                width="100%" 
                height="100%" 
                style={{ border: 'none' }}
              />
            ) : (
              <img 
                src={currentFile} 
                alt={certifications[activeIdx].title}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            )}
          </div>

          {/* Details */}
          <div style={{ marginTop: '1rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--aged-gold)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
              {certifications[activeIdx].issuer.toUpperCase()}
            </span>
            <h3 style={{ fontFamily: 'var(--font-sans)', color: 'var(--lavender)', fontSize: '1.4rem', marginTop: '0.25rem' }}>
              {certifications[activeIdx].title}
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginTop: '0.5rem', fontFamily: 'var(--font-mono)' }}>
              Skills: {certifications[activeIdx].skills}
            </p>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
            <button
              onClick={() => setModalFile(currentFile)}
              style={{
                flex: 1,
                padding: '0.75rem',
                background: 'transparent',
                border: '1px solid var(--lavender)',
                color: 'var(--lavender)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                cursor: 'pointer',
                borderRadius: '4px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(123, 95, 214, 0.1)'}
              onMouseLeave={(e) => e.target.style.background = 'transparent'}
            >
              View Full
            </button>
            <button
              onClick={() => window.open(currentFile, '_blank')}
              style={{
                flex: 1,
                padding: '0.75rem',
                background: 'var(--aged-gold)',
                border: '1px solid var(--aged-gold)',
                color: 'var(--obsidian)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                borderRadius: '4px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.opacity = '0.9'}
              onMouseLeave={(e) => e.target.style.opacity = '1'}
            >
              Download
            </button>
          </div>
        </div>
      </div>

      {/* Modal for Zoomed View */}
      <AnimatePresence>
        {modalFile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalFile(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(0,0,0,0.9)',
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem'
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '95%',
                maxWidth: '1600px',
                height: '90vh',
                background: 'var(--obsidian)',
                border: '1px solid var(--purple-dim)',
                borderRadius: '12px',
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setModalFile(null)}
                style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  background: 'rgba(0,0,0,0.5)',
                  border: 'none',
                  color: 'white',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  zIndex: 10
                }}
              >
                ×
              </button>

              {modalFile.toLowerCase().endsWith('.pdf') ? (
                <embed 
                  src={modalFile} 
                  type="application/pdf" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 'none' }}
                />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
                  <img 
                    src={modalFile} 
                    alt="Certificate"
                    style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                  />
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
