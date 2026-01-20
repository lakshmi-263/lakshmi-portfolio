import React from 'react';
import { User, Calendar, MapPin, Mail } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="section" style={{ backgroundColor: 'var(--surface-color)' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>

                {/* Left Column: Visual/Image Placeholder */}
                <div style={{ position: 'relative' }}>
                    <div style={{
                        aspectRatio: '1/1',
                        borderRadius: 'var(--border-radius)',
                        background: 'linear-gradient(45deg, var(--surface-hover), var(--bg-color))',
                        position: 'relative',
                        overflow: 'hidden',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <User size={64} color="var(--text-secondary)" />
                    </div>
                    {/* Decorative elements */}
                    <div style={{
                        position: 'absolute',
                        bottom: '-20px',
                        right: '-20px',
                        width: '100px',
                        height: '100px',
                        background: 'var(--primary-color)',
                        borderRadius: '50%',
                        filter: 'blur(40px)',
                        zIndex: 0,
                        opacity: 0.5
                    }} />
                </div>

                {/* Right Column: Content */}
                <div>
                    <h2 style={{ marginBottom: '2rem' }}>About <span style={{ color: 'var(--primary-color)' }}>Me</span></h2>

                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                        I am a Final-year Computer Science student at Malla Reddy University with a strong foundation in Full Stack Web Development.
                        I specialize in building secure, scalable applications using <strong>JavaScript, PHP, and MySQL</strong>.
                    </p>

                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
                        My journey involves hands-on experience with WordPress and custom web architectures. I am a quick learner with solid problem-solving skills,
                        motivated to work on challenging projects that make a real difference.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ padding: '0.8rem', backgroundColor: 'rgba(139, 92, 246, 0.1)', borderRadius: '50%', color: 'var(--primary-color)' }}>
                                <MapPin size={20} />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Location</h4>
                                <p style={{ fontWeight: '500' }}>Hyderabad, India</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ padding: '0.8rem', backgroundColor: 'rgba(236, 72, 153, 0.1)', borderRadius: '50%', color: 'var(--accent-color)' }}>
                                <Calendar size={20} />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Education</h4>
                                <p style={{ fontWeight: '500' }}>B.Tech CSE (IoT)</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;
