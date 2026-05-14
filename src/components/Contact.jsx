import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('TRANSMITTING...');

    const formData = new FormData(e.target);
    const data = {
      service_id: 'service_7igbdjs',
      template_id: 'template_787r5an',
      user_id: 'S9XRWkQRe05fDw5bi',
      template_params: {
        from_name: formData.get('name'),
        from_email: formData.get('email'),
        message: formData.get('message')
      }
    };

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setStatus('TRANSMISSION SUCCESSFUL');
        e.target.reset();
      } else {
        setStatus('TRANSMISSION FAILED');
      }
    } catch (error) {
      setStatus('TRANSMISSION FAILED');
    } finally {
      setIsSubmitting(false);
      // Reset status after 3 seconds
      setTimeout(() => setStatus(''), 3000);
    }
  };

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
          Connect
        </span>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--aged-gold)', fontSize: '3rem', marginTop: '0.5rem' }}>
          Establish Connection
        </h2>
      </div>

      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '4rem',
        alignItems: 'start'
      }}>
        {/* Left Side: Contact Form */}
        <div style={{
          background: 'var(--card-surface)',
          border: '1px solid var(--purple-dim)',
          borderRadius: '12px',
          padding: '2.5rem',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
        }}>
          <h3 style={{ fontFamily: 'var(--font-mono)', color: 'var(--aged-gold)', fontSize: '1.2rem', marginBottom: '1.5rem' }}>
            // TRANSMIT MESSAGE
          </h3>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', color: 'var(--lavender)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                IDENTIFIER (NAME)
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(123, 95, 214, 0.2)',
                  borderRadius: '4px',
                  color: 'white',
                  fontFamily: 'var(--font-sans)',
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', color: 'var(--lavender)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                RETURN ADDRESS (EMAIL)
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(123, 95, 214, 0.2)',
                  borderRadius: '4px',
                  color: 'white',
                  fontFamily: 'var(--font-sans)',
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontFamily: 'var(--font-mono)', color: 'var(--lavender)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                PAYLOAD (MESSAGE)
              </label>
              <textarea
                name="message"
                rows="5"
                placeholder="Compose your message here..."
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(123, 95, 214, 0.2)',
                  borderRadius: '4px',
                  color: 'white',
                  fontFamily: 'var(--font-sans)',
                  outline: 'none',
                  resize: 'none'
                }}
              />
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02, background: 'var(--aged-gold)', color: 'var(--obsidian)' }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '0.75rem',
                background: 'transparent',
                border: '1px solid var(--aged-gold)',
                color: 'var(--aged-gold)',
                fontFamily: 'var(--font-mono)',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                borderRadius: '4px',
                transition: 'all 0.3s ease',
                marginTop: '1rem',
                opacity: isSubmitting ? 0.5 : 1
              }}
            >
              {status || 'SEND TRANSMISSION'}
            </motion.button>
          </form>
        </div>

        {/* Right Side: Social Nodes & Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{
            background: 'var(--card-surface)',
            border: '1px solid var(--purple-dim)',
            borderRadius: '12px',
            padding: '2rem',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
          }}>
            <h3 style={{ fontFamily: 'var(--font-mono)', color: 'var(--aged-gold)', fontSize: '1.2rem', marginBottom: '1.5rem' }}>
              // ESTABLISH CONNECTION
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a
                href="/resume.pdf"
                download
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--aged-gold)',
                  borderRadius: '4px',
                  color: 'var(--aged-gold)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(212, 175, 55, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.02)';
                }}
              >
                <div style={{ width: '6px', height: '6px', background: 'var(--aged-gold)', transform: 'rotate(45deg)', flexShrink: 0 }}></div> [ RESUME ] Download PDF
              </a>

              <a
                href="mailto:charantejworkspace@gmail.com"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(123, 95, 214, 0.2)',
                  borderRadius: '4px',
                  color: 'var(--lavender)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = 'var(--lavender)';
                  e.target.style.background = 'rgba(123, 95, 214, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = 'rgba(123, 95, 214, 0.2)';
                  e.target.style.background = 'rgba(255,255,255,0.02)';
                }}
              >
                <div style={{ width: '6px', height: '6px', background: 'var(--aged-gold)', transform: 'rotate(45deg)', flexShrink: 0 }}></div> Email: charantejworkspace@gmail.com
              </a>

              <a
                href="tel:+919182457456"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(123, 95, 214, 0.2)',
                  borderRadius: '4px',
                  color: 'var(--lavender)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = 'var(--lavender)';
                  e.target.style.background = 'rgba(123, 95, 214, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = 'rgba(123, 95, 214, 0.2)';
                  e.target.style.background = 'rgba(255,255,255,0.02)';
                }}
              >
                <div style={{ width: '6px', height: '6px', background: 'var(--aged-gold)', transform: 'rotate(45deg)', flexShrink: 0 }}></div> Phone: +91 9182457456
              </a>

              <a
                href="https://www.linkedin.com/in/charan-tej-s-376a59276/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(123, 95, 214, 0.2)',
                  borderRadius: '4px',
                  color: 'var(--lavender)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = 'var(--lavender)';
                  e.target.style.background = 'rgba(123, 95, 214, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = 'rgba(123, 95, 214, 0.2)';
                  e.target.style.background = 'rgba(255,255,255,0.02)';
                }}
              >
                <div style={{ width: '6px', height: '6px', background: 'var(--aged-gold)', transform: 'rotate(45deg)', flexShrink: 0 }}></div> LinkedIn: /in/charan-tej-s
              </a>

              <a
                href="https://github.com/Charantej515"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(123, 95, 214, 0.2)',
                  borderRadius: '4px',
                  color: 'var(--lavender)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = 'var(--lavender)';
                  e.target.style.background = 'rgba(123, 95, 214, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = 'rgba(123, 95, 214, 0.2)';
                  e.target.style.background = 'rgba(255,255,255,0.02)';
                }}
              >
                <div style={{ width: '6px', height: '6px', background: 'var(--aged-gold)', transform: 'rotate(45deg)', flexShrink: 0 }}></div> GitHub: @Charantej515
              </a>

              <a
                href="https://www.instagram.com/charantej._.royal?igsh=NW85NG5pN3ZqNGxp"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(123, 95, 214, 0.2)',
                  borderRadius: '4px',
                  color: 'var(--lavender)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = 'var(--lavender)';
                  e.target.style.background = 'rgba(123, 95, 214, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = 'rgba(123, 95, 214, 0.2)';
                  e.target.style.background = 'rgba(255,255,255,0.02)';
                }}
              >
                <div style={{ width: '6px', height: '6px', background: 'var(--aged-gold)', transform: 'rotate(45deg)', flexShrink: 0 }}></div> Instagram: @charantej._.royal
              </a>
            </div>
          </div>

          <div style={{
            textAlign: 'center',
            color: 'var(--muted-slate)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            marginTop: 'auto'
          }}>
            <p>© 2026 CHARAN TEJ S.</p>
            <p style={{ marginTop: '0.25rem' }}>All Systems Operational.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
