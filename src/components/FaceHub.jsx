import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Humanoid3D from './Humanoid3D.jsx';

const projects = [
  {
    id: "aicas",
    title: "AICAS — ERP Platform",
    shortDesc: "A production-grade microservices system designed for multi-tenant educational institutions.",
    corner: 'tl',
    pages: [
      {
        type: "text",
        content: "Overview: An enterprise-grade ERP designed for multi-tenancy, enabling schools and colleges to manage academic, hostel, and administrative workflows on a single scalable architecture.\n\nStats:\n• 10+ Microservices\n• 99.9% Uptime\n• 4000+ Active Users\n• RBAC Auth"
      },
      {
        type: "text",
        content: "Problem: Educational institutions struggled with rigid systems that couldn't handle the diverse hierarchies of school grades vs. college departments.\n\nSolution: Developed a configurable microservices layer that adapts its domain logic based on the institution type while maintaining strict data isolation."
      },
      {
        type: "list",
        title: "Key Contributions:",
        items: [
          "Designed role-based ticketing workflows allowing students, teachers, and admins to resolve tickets efficiently.",
          "Built a comprehensive Hostel Management module with capacity limits, floor restrictions, and vacancy tracking.",
          "Implemented JWT-based RBAC ensuring users only access authorized resources across multiple services.",
          "Architected a multi-tenant database strategy enabling data isolation at the API layer."
        ]
      },
      {
        type: "list",
        title: "Tech Stack:",
        items: ["React", "Django REST", "PostgreSQL", "RabbitMQ", "Docker", "Redis", "WebSocket", "JWT"]
      }
    ]
  },
  {
    id: "ai-interviewer",
    title: "AI Interview Platform",
    shortDesc: "An AI-powered interview agent that automates technical evaluations.",
    corner: 'tr',
    pages: [
      {
        type: "text",
        content: "Overview: A scalable platform designed to handle the complexity of real-world technical interviews, focusing on continuity and intelligent evaluation.\n\nStats:\n• 99.5% Completion\n• Session Recovery\n• Zero-Progress-Loss\n• Adaptive Eval"
      },
      {
        type: "text",
        content: "Problem: Scaling technical interviews is manual-intensive, and progress is often lost during network interruptions or page refreshes.\n\nSolution: Implemented a 'Zero-Progress-Loss' guarantee using session persistence and real-time state synchronization via WebSockets."
      },
      {
        type: "list",
        title: "Key Contributions:",
        items: [
          "Developed the Session State Recovery system to prevent progress loss during refreshes or interruptions.",
          "Integrated Gemini AI for automated question generation and candidate evaluation based on real-time responses.",
          "Built an automated scheduling engine that manages concurrent interview slots and role-based access.",
          "Delivered 99.5% completion rates by optimizing frontend-backend synchronization."
        ]
      },
      {
        type: "list",
        title: "Tech Stack:",
        items: ["React", "Django REST", "Gemini AI", "WebSocket", "Redis", "PostgreSQL", "JWT"]
      }
    ]
  },
  {
    id: "quizzyhub",
    title: "QuizzyHub — EdTech",
    shortDesc: "A web-based interactive quiz platform enabling real-time assessments.",
    corner: 'bl',
    pages: [
      {
        type: "text",
        content: "Overview: A lightweight, high-performance assessment tool for educational environments.\n\nStats:\n• Real-time Participation\n• Live Analytics\n• Teacher Dashboards\n• Interactive UX"
      },
      {
        type: "list",
        title: "Key Features:",
        items: [
          "Real-time answer tracking and participation scoring.",
          "Detailed analytics for performance comparison.",
          "Secure teacher dashboard for quiz management.",
          "Clean, intuitive student interface for low-latency interactions."
        ]
      },
      {
        type: "list",
        title: "Tech Stack:",
        items: ["HTML", "CSS", "JavaScript", "PHP", "MySQL",]
      }
    ]
  },
  {
    id: "tool-in-tips",
    title: "Tool in Tips — ML Engine",
    shortDesc: "An intelligent recommendation engine utilizing NLP to suggest optimal developer tools.",
    corner: 'br',
    pages: [
      {
        type: "text",
        content: "Overview: Helps developers navigate the vast ecosystem of modern tools by matching their project constraints with the best-fit technology stack.\n\nStats:\n• Decision Logic\n• Model Accuracy\n• NLP Processing\n• Tech Stack Gen"
      },
      {
        type: "list",
        title: "Key Features:",
        items: [
          "Collaborative filtering to recommend tools based on similar project profiles.",
          "NLP requirement analysis to extract intent from project descriptions.",
          "Personalized technology roadmaps for developers.",
          "Scalable model trained on a wide variety of developer tool metadata."
        ]
      },
      {
        type: "list",
        title: "Tech Stack:",
        items: ["Python", "TensorFlow", "Scikit-learn", "NLP", "Pandas", "Random Forest"]
      }
    ]
  }
];

export default function FaceHub() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [activeProject, setActiveProject] = useState(null);
  const [humanSide, setHumanSide] = useState(null);
  const containerRef = useRef(null);

  const handleCardClick = (project) => {
    setActiveProject(project);

    // Determine side based on corner (Inverted: card on left -> human on right)
    const side = (project.corner === 'tl' || project.corner === 'bl') ? 'right' : 'left';
    setHumanSide(side);

    setTimeout(() => {
      setSelectedProject(project);
      setCurrentPage(0);
    }, 800);
  };

  const handleCloseBook = () => {
    setSelectedProject(null);
    setActiveProject(null);
    setHumanSide(null);
  };

  const corners = {
    tl: { top: '15%', left: '15%' },
    tr: { top: '15%', right: '15%' },
    bl: { bottom: '15%', left: '15%' },
    br: { bottom: '15%', right: '15%' }
  };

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
        background: 'var(--obsidian)',
        scrollSnapAlign: 'start',
        scrollMarginTop: '15vh',
        overflow: 'hidden'
      }}
    >
      {/* Section Heading */}
      <h2 style={{ 
        position: 'absolute', 
        top: '4rem', 
        left: '50%', 
        transform: 'translateX(-50%)',
        fontFamily: 'var(--font-mono)', 
        color: 'var(--aged-gold)', 
        fontSize: '1.5rem', 
        letterSpacing: '0.2rem',
        zIndex: 10,
        opacity: selectedProject ? 0 : 1,
        transition: 'opacity 0.3s ease'
      }}>
        PROJECTS
      </h2>

      {/* 3D Canvas */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 5, pointerEvents: 'none' }}>
        <Humanoid3D isHolding={selectedProject !== null} side={humanSide} />
      </div>

      {/* 4 Corner Projects */}
      <AnimatePresence>
        {!selectedProject && projects.map(project => {
          const isCurrentActive = activeProject && activeProject.id === project.id;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isCurrentActive ? {
                top: '50%',
                left: '50%',
                x: '-50%',
                y: '-50%',
                scale: 0.5,
                opacity: 0.5,
                zIndex: 50
              } : {
                ...corners[project.corner],
                opacity: activeProject ? 0 : 1,
                scale: 1,
                zIndex: 20
              }}
              exit={{ opacity: 0 }}
              whileHover={!activeProject ? { scale: 1.05, borderColor: 'var(--lavender)' } : {}}
              onClick={() => !activeProject && handleCardClick(project)}
              style={{
                position: 'absolute',
                width: '320px',
                background: 'var(--card-surface)',
                border: '1px solid var(--purple-dim)',
                borderRadius: '8px',
                padding: '1.5rem',
                cursor: 'pointer',
                transition: 'border-color 0.3s ease, opacity 0.3s ease',
                boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-mono)', color: 'var(--aged-gold)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                {project.title}
              </h3>
              <p style={{ color: 'var(--muted-slate)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                {project.shortDesc}
              </p>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* 3D Book Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'rgba(10, 9, 15, 0.4)',
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: humanSide === 'left' ? 'flex-end' : 'flex-start',
              paddingLeft: humanSide === 'right' ? '10%' : '0',
              paddingRight: humanSide === 'left' ? '10%' : '0'
            }}
            onClick={handleCloseBook}
          >
            {/* The Book */}
            <motion.div
              initial={{ scale: 0.5, rotateY: humanSide === 'left' ? -30 : 30 }}
              animate={{ scale: 1, rotateY: humanSide === 'left' ? -10 : 10 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 150, damping: 20 }}
              style={{
                width: '900px',
                height: '675px',
                background: '#ffffff',
                border: '1px solid rgba(0,0,0,0.1)',
                borderRadius: '4px',
                display: 'flex',
                boxShadow: '0 30px 60px rgba(0,0,0,0.3)',
                transformStyle: 'preserve-3d',
                overflow: 'hidden'
              }}
              onClick={e => e.stopPropagation()}
            >
              {/* Left Page */}
              <div style={{
                flex: 1,
                padding: '3rem',
                borderRight: '1px solid rgba(0, 0, 0, 0.1)',
                background: '#f9f9f9',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                <h2 style={{ fontFamily: 'var(--font-mono)', color: '#1a1a2e', fontSize: '2rem', textAlign: 'center', lineHeight: '1.4' }}>
                  {selectedProject.title}
                </h2>
              </div>

              {/* Right Page */}
              <div style={{ flex: 1, padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#ffffff' }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPage}
                    initial={{ opacity: 0, rotateY: 90 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    exit={{ opacity: 0, rotateY: -90 }}
                    transition={{ duration: 0.4 }}
                    style={{ transformOrigin: 'left center', height: '100%', display: 'flex', flexDirection: 'column' }}
                  >
                    {selectedProject.pages[currentPage].type === "text" ? (
                      <p style={{ color: '#333333', fontSize: '1.1rem', lineHeight: '1.8', fontFamily: 'var(--font-serif)', whiteSpace: 'pre-line' }}>
                        {selectedProject.pages[currentPage].content}
                      </p>
                    ) : (
                      <div style={{ height: '100%' }}>
                        <h3 style={{ color: '#1a1a2e', fontFamily: 'var(--font-mono)', fontSize: '1.2rem', marginBottom: '1.5rem' }}>
                          {selectedProject.pages[currentPage].title}
                        </h3>
                        <ul style={{ paddingLeft: '1.5rem', color: '#333333', fontSize: '1.05rem', lineHeight: '1.8' }}>
                          {selectedProject.pages[currentPage].items.map((item, idx) => (
                            <li key={idx} style={{ marginBottom: '1rem' }}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                  <span style={{ color: '#666666', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
                    PAGE {currentPage + 1} / {selectedProject.pages.length}
                  </span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {currentPage > 0 && (
                      <button
                        onClick={() => setCurrentPage(prev => prev - 1)}
                        style={{ background: '#e0e0e0', border: 'none', color: '#333333', cursor: 'pointer', padding: '0.6rem 1.2rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', borderRadius: '4px' }}
                      >
                        PREV
                      </button>
                    )}

                    <button
                      onClick={() => {
                        if (currentPage < selectedProject.pages.length - 1) {
                          setCurrentPage(prev => prev + 1);
                        } else {
                          handleCloseBook();
                        }
                      }}
                      style={{
                        background: '#1a1a2e',
                        border: 'none',
                        color: '#ffffff',
                        cursor: 'pointer',
                        padding: '0.6rem 1.2rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        borderRadius: '4px',
                        fontWeight: 'bold'
                      }}
                    >
                      {currentPage < selectedProject.pages.length - 1 ? 'NEXT' : 'CLOSE'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
