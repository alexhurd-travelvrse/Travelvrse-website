import { Linkedin } from 'lucide-react';
import '../pages/PartnerPage.css';
import './TeamSection.css';

const team = [
  {
    name: 'Alex Hurd',
    role: 'Founder & CEO',
    image: '/models/Alex_Hurd.jpg',
    linkedin: 'https://www.linkedin.com/in/alexhurd/',
    background: 'Ex Play2Pay, Shazam, Infospace, Orange'
  },
  {
    name: 'Lee Probert',
    role: 'Technical Advisor',
    image: '/models/lee Probert.png',
    linkedin: 'https://www.linkedin.com/in/leeprobert/',
    background: 'Weald Creative'
  },
  {
    name: 'Julian Houchin',
    role: 'Chairman',
    image: '/models/Julianphoto.jpg',
    linkedin: 'https://www.linkedin.com/in/julianhouchin/',
    background: 'Ex GLC Resorts, IO Resort, Radisson Blu, Carlson Rezidor'
  },
  {
    name: 'Lindsay Kotas',
    role: 'Board Advisor',
    image: '/models/LindsayKotas.jpg',
    linkedin: 'https://www.linkedin.com/in/lindsay-kotas/',
    background: 'Insignia Event Services, Ex Marriott'
  },
  {
    name: 'Amir Azulay',
    role: 'Board Advisor',
    image: '/models/Amir Azulay.png',
    linkedin: 'https://www.linkedin.com/in/amirazulay/',
    background: 'CEO Travel Curious'
  },
  {
    name: 'Alex Grant',
    role: 'Board Advisor',
    image: '/models/Alex Grant.png',
    linkedin: 'https://www.linkedin.com/in/grantalex/',
    background: 'Head of Hotel Solutions Travel Curious'
  },
  {
    name: 'Tristan Gadsby',
    role: 'Board Advisor',
    image: '/models/tristan.jpg',
    linkedin: 'https://www.linkedin.com/in/tristangadsby/',
    background: 'CEO Alliants'
  }
];

const TeamSection = () => {
  return (
    <section className="team-section" id="team">
      <div className="team-inner">
        <div className="team-header">
          <div>
            <div className="prtn-eyebrow" style={{ marginBottom: '10px' }}>
              Our Team
            </div>
            <h2 className="prtn-h2">
              Hospitality, mobile &amp; discovery veterans
            </h2>
          </div>

          <div className="team-pills">
            {[
              'Gamification & Loyalty',
              'Mobile & Immersive Discovery',
              'Travel Experiences',
              'Hotel Operations'
            ].map((domain) => (
              <span key={domain} className="team-pill">
                {domain}
              </span>
            ))}
          </div>
        </div>

        <div className="team-grid">
          {team.map((member) => (
            <article key={member.name} className="team-item">
              <div className="team-item-top">
                <div className="member-image-wrapper">
                  <img src={member.image} alt={member.name} className="member-image" />
                </div>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkedin-link"
                    aria-label={`${member.name} on LinkedIn`}
                  >
                    <Linkedin size={16} strokeWidth={2} />
                  </a>
                )}
              </div>

              <h3 className="member-name">{member.name}</h3>
              <p className="member-role">{member.role}</p>
              <p className="member-background">{member.background}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
