import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Github } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would send an email
        window.location.href = `mailto:lakshmilakshmi8854@gmail.com?subject=Contact from Portfolio - ${formData.name}&body=${formData.message}`;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="contact" className="section">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Get In <span style={{ color: 'var(--primary-color)' }}>Touch</span></h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        Interested in working together or have a question? Feel free to reach out.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '4rem',
                    maxWidth: '1000px',
                    margin: '0 auto'
                }}>

                    {/* Contact Info */}
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Contact Information</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <div style={{ padding: '1rem', backgroundColor: 'var(--surface-color)', borderRadius: '12px', color: 'var(--primary-color)' }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email Me</p>
                                    <a href="mailto:lakshmilakshmi8854@gmail.com" style={{ fontWeight: '500', fontSize: '1.1rem' }}>lakshmilakshmi8854@gmail.com</a>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <div style={{ padding: '1rem', backgroundColor: 'var(--surface-color)', borderRadius: '12px', color: 'var(--accent-color)' }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Call Me</p>
                                    <a href="tel:9347938065" style={{ fontWeight: '500', fontSize: '1.1rem' }}>9347938065</a>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <div style={{ padding: '1rem', backgroundColor: 'var(--surface-color)', borderRadius: '12px', color: 'var(--primary-color)' }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Location</p>
                                    <p style={{ fontWeight: '500', fontSize: '1.1rem' }}>Hyderabad, India</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '3rem' }}>
                            <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Follow Me</h4>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <a href="#" style={{
                                    padding: '0.8rem',
                                    backgroundColor: 'var(--surface-color)',
                                    borderRadius: '50%',
                                    color: 'var(--text-primary)',
                                    transition: 'background-color 0.2s ease'
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-color)'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--surface-color)'}
                                >
                                    <Github size={20} />
                                </a>
                                <a href="#" style={{
                                    padding: '0.8rem',
                                    backgroundColor: 'var(--surface-color)',
                                    borderRadius: '50%',
                                    color: 'var(--text-primary)',
                                    transition: 'background-color 0.2s ease'
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-color)'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--surface-color)'}
                                >
                                    <Linkedin size={20} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form onSubmit={handleSubmit} style={{
                        backgroundColor: 'var(--surface-color)',
                        padding: '2.5rem',
                        borderRadius: 'var(--border-radius)',
                        border: '1px solid var(--border-color)'
                    }}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Your Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.8rem 1rem',
                                    borderRadius: '8px',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'var(--bg-color)',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    fontFamily: 'inherit'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Your Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.8rem 1rem',
                                    borderRadius: '8px',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'var(--bg-color)',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    fontFamily: 'inherit'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                required
                                value={formData.message}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.8rem 1rem',
                                    borderRadius: '8px',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'var(--bg-color)',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    fontFamily: 'inherit',
                                    resize: 'vertical'
                                }}
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            style={{
                                width: '100%',
                                padding: '1rem',
                                backgroundColor: 'var(--primary-color)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                fontWeight: '600',
                                fontSize: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                transition: 'background-color 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-color)'}
                        >
                            Send Message <Send size={20} />
                        </button>
                    </form>
                </div>
            </div>

            {/* Footer */}
            <div style={{
                marginTop: '6rem',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '2rem',
                paddingBottom: '2rem',
                textAlign: 'center',
                color: 'var(--text-secondary)'
            }}>
                <p>© {new Date().getFullYear()} Lakshmi. All rights reserved.</p>
            </div>
        </section>
    );
};

export default Contact;
