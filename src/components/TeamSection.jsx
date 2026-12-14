import { Linkedin } from 'lucide-react';
import './TeamSection.css';

const team = [
    {
        name: "Alex Hurd",
        role: "Founder & CEO",
        image: "/models/Alex_Hurd.jpg",
        linkedin: "https://www.linkedin.com/in/alexhurd/",
        background: "Ex Play2Pay, Shazam, Infospace, Orange"
    },
    {
        name: "Lee Probert",
        role: "Technical Advisor",
        image: "/models/lee Probert.png",
        linkedin: "https://www.linkedin.com/in/leeprobert/",
        background: "Weald Creative"
    },
    {
        name: "Julian Houchin",
        role: "Chairman",
        image: "/models/Julianphoto.jpg",
        linkedin: "https://www.linkedin.com/in/julianhouchin/",
        background: "Ex GLC Resorts, IO Resort, Radisson Blu, Carlson Rezidor"
    },
    {
        name: "Lindsay Kotas",
        role: "Board Advisor",
        image: "/models/LindsayKotas.jpg",
        linkedin: "https://www.linkedin.com/in/lindsay-kotas/",
        background: "Insignia Event Services, Ex Marriott"
    },
    {
        name: "Amir Azulay",
        role: "Board Advisor",
        image: "/models/Amir Azulay.png",
        linkedin: "https://www.linkedin.com/in/amirazulay/",
        background: "CEO Travel Curious"
    },
    {
        name: "Alex Grant",
        role: "Board Advisor",
        image: "/models/Alex Grant.png",
        linkedin: "https://www.linkedin.com/in/grantalex/",
        background: "Head of Hotel Solutions Travel Curious"
    },
    {
        name: "Tristan Gadsby",
        role: "Board Advisor",
        image: "/models/tristan.jpg",
        linkedin: "https://www.linkedin.com/in/tristangadsby/",
        background: "CEO Alliants"
    }
];

const TeamSection = () => {
    return (
        <section className="section-padding team-section" id="team">
            <div className="container">
                <div className="section-header text-center animate-fade-up" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                    <h2 className="team-title" style={{ 
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: 'clamp(2.4rem, 4.5vw, 3.5rem)',
                        fontWeight: '600', 
                        letterSpacing: '-0.02em',
                        lineHeight: '1.15',
                        marginBottom: '1rem', 
                        color: '#111318' 
                    }}>
                        Our <span style={{ color: '#4F46E5' }}>Team</span>
                    </h2>

                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '10px',
                        maxWidth: '850px',
                        margin: '1.25rem auto 0 auto'
                    }}>
                        {[
                            'Gamification & Loyalty',
                            'Mobile & Immersive Discovery',
                            'Travel Experiences',
                            'Hotel Operations'
                        ].map((domain, i) => (
                            <span 
                                key={i}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '7px 18px',
                                    background: '#FFFFFF',
                                    border: '1px solid rgba(17, 19, 24, 0.1)',
                                    borderRadius: '999px',
                                    fontSize: '0.86rem',
                                    fontWeight: '600',
                                    color: '#111318',
                                    letterSpacing: '0.02em',
                                    boxShadow: '0 4px 12px rgba(17, 19, 24, 0.04)'
                                }}
                            >
                                <span style={{ 
                                    width: '6px', 
                                    height: '6px', 
                                    borderRadius: '50%', 
                                    background: i % 2 === 0 ? '#4F46E5' : '#FF5733'
                                }}></span>
                                {domain}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="team-grid">
                    {team.map((member, index) => (
                        <div key={index} className="team-card glass-card animate-fade-up" style={{ 
                            animationDelay: `${index * 0.1}s`
                        }}>
                            {member.linkedin && (
                                <a 
                                    href={member.linkedin} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="linkedin-link"
                                >
                                    <Linkedin size={18} strokeWidth={2.5} />
                                </a>
                            )}
                            <div className="member-image-wrapper">
                                <img src={member.image} alt={member.name} className="member-image" />
                            </div>
                            <div className="member-info">
                                <h3 className="member-name">{member.name}</h3>
                                <p className="member-role text-gold">
                                    {member.role}
                                </p>
                                <div className="member-background">
                                    {member.background ? (
                                        <p>{member.background}</p>
                                    ) : (
                                        <p style={{ opacity: 0.2 }}>—</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TeamSection;
