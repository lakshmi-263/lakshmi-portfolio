import React from 'react';
import { ArrowRight, Download, Mail, ChevronDown } from 'lucide-react';
import resume from '../assets/Lakshhh_Resume_Associate_Software_Engineer.pdf';

const Hero = () => {
    return (
        <section id="home" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            paddingTop: '80px',
            overflow: 'hidden'
        }}>
            {/* Background Glow */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(10, 10, 10, 0) 70%)',
                zIndex: -1,
                pointerEvents: 'none',
            }} />

            <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
                <div style={{
                    display: 'inline-block',
                    padding: '0.5rem 1rem',
                    borderRadius: '2rem',
                    backgroundColor: 'rgba(39, 39, 42, 0.5)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    marginBottom: '1.5rem',
                }}>
                    <span style={{
                        color: 'var(--primary-color)',
                        fontWeight: '600',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary-color)' }}></span>
                        Available for Opportunities
                    </span>
                </div>

                <h1 style={{
                    fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                    lineHeight: '1.1',
                    marginBottom: '1.5rem',
                    background: 'linear-gradient(to right, #fff, #9ca3af)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                }}>
                    Building Digital <br />
                    <span style={{ background: 'linear-gradient(to right, var(--primary-color), var(--accent-color))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                        Experiences
                    </span>
                </h1>

                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '2.5rem',
                    lineHeight: '1.6',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    Hi, I'm <strong style={{ color: 'var(--text-primary)' }}>Lakshmi</strong>. A Final-Year Computer Science Student passionate about building secure, scalable web applications and WordPress solutions.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a
                        href="#projects"
                        style={{
                            padding: '0.8rem 2rem',
                            backgroundColor: 'var(--text-primary)',
                            color: 'var(--bg-color)',
                            borderRadius: '2rem',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            transition: 'transform 0.2s ease',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        View Work <ArrowRight size={20} />
                    </a>

                    <a
                        href={resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            padding: '0.8rem 2rem',
                            backgroundColor: 'rgba(39, 39, 42, 0.5)',
                            color: 'var(--text-primary)',
                            borderRadius: '2rem',
                            fontWeight: '600',
                            border: '1px solid var(--border-color)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--surface-hover)';
                            e.currentTarget.style.borderColor = 'var(--text-secondary)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(39, 39, 42, 0.5)';
                            e.currentTarget.style.borderColor = 'var(--border-color)';
                        }}
                    >
                        Download CV <Download size={20} />
                    </a>
                </div>

                <div style={{ marginTop: '5rem', animation: 'bounce 2s infinite' }}>
                    <ChevronDown style={{ color: 'var(--text-secondary)', opacity: 0.5 }} />
                </div>
            </div>

            <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
      `}</style>
        </section>
    );
};

export default Hero;
