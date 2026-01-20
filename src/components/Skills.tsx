import React from 'react';
import { Code, Database, Layout, Terminal } from 'lucide-react';

interface SkillCardProps {
    title: string;
    icon: React.ReactNode;
    skills: string[];
    color: string;
}

const SkillCard: React.FC<SkillCardProps> = ({ title, icon, skills, color }) => (
    <div
        style={{
            backgroundColor: 'var(--surface-color)',
            padding: '2rem',
            borderRadius: 'var(--border-radius)',
            border: '1px solid var(--border-color)',
            transition: 'transform 0.3s ease',
            height: '100%',
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
        <div style={{
            display: 'inline-flex',
            padding: '1rem',
            borderRadius: '12px',
            backgroundColor: `rgba(${color}, 0.1)`,
            color: `rgb(${color})`,
            marginBottom: '1.5rem'
        }}>
            {icon}
        </div>
        <h3 style={{ marginBottom: '1rem' }}>{title}</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {skills.map((skill) => (
                <span key={skill} style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: 'var(--surface-hover)',
                    borderRadius: '2rem',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    border: '1px solid rgba(255,255,255,0.05)'
                }}>
                    {skill}
                </span>
            ))}
        </div>
    </div>
);

const Skills = () => {
    const skillCategories = [
        {
            title: 'Frontend Development',
            icon: <Layout size={24} />,
            color: '236, 72, 153', // pink-500
            skills: ['HTML5', 'CSS3', 'JavaScript', 'React (Basic)', 'Responsive Design']
        },
        {
            title: 'Backend Development',
            icon: <Database size={24} />,
            color: '139, 92, 246', // violet-500
            skills: ['PHP', 'MySQL', 'Node.js', 'REST APIs', 'Apache/Nginx']
        },
        {
            title: 'CMS & Platforms',
            icon: <Code size={24} />,
            color: '59, 130, 246', // blue-500
            skills: ['WordPress', 'Theme Customization', 'WooCommerce']
        },
        {
            title: 'Tools & Version Control',
            icon: <Terminal size={24} />,
            color: '16, 185, 129', // emerald-500
            skills: ['Git', 'Composer', 'VS Code', 'Chrome DevTools']
        }
    ];

    return (
        <section id="skills" className="section">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Technical <span style={{ color: 'var(--primary-color)' }}>Skills</span></h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        A comprehensive overview of my technical expertise and the technologies I work with.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '2rem'
                }}>
                    {skillCategories.map((category) => (
                        <SkillCard key={category.title} {...category} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
