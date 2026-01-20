import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
    title: string;
    description: string[];
    technologies: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, technologies }) => (
    <div style={{
        backgroundColor: 'var(--surface-color)',
        borderRadius: 'var(--border-radius)',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
    }}>
        <div style={{ padding: '2rem', flex: 1 }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
            <ul style={{
                color: 'var(--text-secondary)',
                marginBottom: '1.5rem',
                paddingLeft: '1.2rem',
                listStyle: 'disc'
            }}>
                {description.map((item, index) => (
                    <li key={index} style={{ marginBottom: '0.5rem' }}>{item}</li>
                ))}
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
                {technologies.map((tech) => (
                    <span key={tech} style={{
                        fontSize: '0.8rem',
                        padding: '0.3rem 0.8rem',
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        borderRadius: '4px',
                        color: 'var(--primary-color)',
                        fontWeight: '500'
                    }}>
                        {tech}
                    </span>
                ))}
            </div>
        </div>
        <div style={{
            padding: '1.5rem',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            gap: '1rem'
        }}>
            <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-primary)' }}>
                <Github size={18} /> Code
            </a>
            <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: '500', color: 'var(--primary-color)' }}>
                <ExternalLink size={18} /> Live Demo
            </a>
        </div>
    </div>
);

const Projects = () => {
    const projects = [
        {
            title: 'University Contact Tracing App',
            description: [
                'Designed to track student interactions and notify users about possible infection exposure.',
                'Implemented secure database-driven logic using PHP and MySQL.',
                'Built responsive UI with role-based access for students and administrators.'
            ],
            technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS']
        },
        {
            title: 'Health & Diet Recommendation System',
            description: [
                'Provides diet plans and symptom-based guidance based on user inputs.',
                'Implemented input validation and clean UI for better user experience.',
                'Designed modular backend logic to simplify future feature expansion.'
            ],
            technologies: ['PHP', 'MySQL', 'JavaScript']
        },
        {
            title: 'WordPress Customization',
            description: [
                'Customized WordPress themes using PHP and CSS following coding standards.',
                'Worked with templates, hooks and improved site responsiveness.',
                'Optimized page layouts and assets for speed.'
            ],
            technologies: ['WordPress', 'PHP', 'CSS']
        }
    ];

    return (
        <section id="projects" className="section" style={{ backgroundColor: 'var(--surface-color)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Featured <span style={{ color: 'var(--accent-color)' }}>Projects</span></h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        A selection of projects that demonstrate my problem-solving skills and technical abilities.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                    gap: '2rem'
                }}>
                    {projects.map((project) => (
                        <ProjectCard key={project.title} {...project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
