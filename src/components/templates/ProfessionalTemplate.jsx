import React, { memo } from 'react';
import { ExternalLink } from 'lucide-react';

const ProfessionalTemplate = memo(function ProfessionalTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;

  const name  = p.fullName || 'Your Name';
  const title = p.jobTitle || '';

  const hasExp      = experience.some(e => e.company || e.position);
  const hasEdu      = education.some(e => e.school || e.degree);
  const hasProjects = projects.length > 0 && projects.some(pr => pr.name);
  const hasSkills   = skills.length > 0;
  const hasHobbies  = hobbies.length > 0;

  const contactParts = [p.email, p.phone, p.location, p.website].filter(Boolean);

  const SectionTitle = ({ children }) => (
    <div style={{ marginBottom: '0.8rem' }}>
      <h2 style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.18em', color: primaryColor, marginBottom: '0.28rem' }}>
        {children}
      </h2>
      <div style={{ height: '1.5px', background: primaryColor, opacity: 0.25 }} />
    </div>
  );

  return (
    <div style={{ fontFamily, color: '#1a1a1a', lineHeight: 1.55 }}>

      {/* Header */}
      <header style={{ textAlign: 'center', marginBottom: '1.5rem', paddingBottom: '1.1rem', borderBottom: '2px solid #111' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '0.03em', color: '#111', marginBottom: '0.2rem' }}>{name}</h1>
        {title && <div style={{ fontSize: '0.88rem', color: primaryColor, fontWeight: 600, letterSpacing: '0.06em', marginBottom: '0.55rem' }}>{title}</div>}
        {contactParts.length > 0 && (
          <div style={{ fontSize: '0.76rem', color: '#6B7280', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.2rem 0.65rem' }}>
            {contactParts.map((c, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span style={{ color: '#D1D5DB' }}>|</span>}
                <span>{c}</span>
              </React.Fragment>
            ))}
          </div>
        )}
      </header>

      {p.summary && (
        <section style={{ marginBottom: '1.25rem' }}>
          <SectionTitle>Professional Summary</SectionTitle>
          <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.75, textAlign: 'justify' }}>{p.summary}</p>
        </section>
      )}

      {hasExp && (
        <section style={{ marginBottom: '1.25rem' }}>
          <SectionTitle>Professional Experience</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {experience.map(exp => (exp.company || exp.position) && (
              <div key={exp.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.25rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111' }}>{exp.position}</span>
                  <span style={{ fontSize: '0.76rem', color: '#6B7280' }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
                </div>
                {exp.company && <div style={{ fontSize: '0.875rem', fontStyle: 'italic', color: '#4B5563', marginTop: '0.1rem' }}>{exp.company}</div>}
                {exp.description && (
                  <div style={{ marginTop: '0.35rem', paddingLeft: '0.65rem', borderLeft: `2px solid ${primaryColor}28` }}>
                    <p style={{ fontSize: '0.82rem', color: '#374151', whiteSpace: 'pre-line', lineHeight: 1.7 }}>{exp.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {hasEdu && (
        <section style={{ marginBottom: '1.25rem' }}>
          <SectionTitle>Education</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {education.map(edu => (edu.school || edu.degree) && (
              <div key={edu.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.25rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111' }}>{edu.degree}</span>
                  <span style={{ fontSize: '0.76rem', color: '#6B7280' }}>{[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}</span>
                </div>
                {edu.school && <div style={{ fontSize: '0.875rem', fontStyle: 'italic', color: '#4B5563', marginTop: '0.1rem' }}>{edu.school}</div>}
                {edu.description && <p style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: '0.2rem' }}>{edu.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {hasProjects && (
        <section style={{ marginBottom: '1.25rem' }}>
          <SectionTitle>Key Projects</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {projects.map(pr => pr.name && (
              <div key={pr.id}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111' }}>{pr.name}</span>
                  {pr.url && (
                    <span style={{ fontSize: '0.73rem', color: primaryColor, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                      <ExternalLink size={9} />{pr.url}
                    </span>
                  )}
                </div>
                {pr.description && <p style={{ fontSize: '0.82rem', color: '#374151', marginTop: '0.2rem', lineHeight: 1.6 }}>{pr.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {hasSkills && (
        <section style={{ marginBottom: hasHobbies ? '1.25rem' : 0 }}>
          <SectionTitle>Core Competencies</SectionTitle>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem 0' }}>
            {skills.map((s, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span style={{ color: '#D1D5DB', padding: '0 0.45rem', fontSize: '0.83rem' }}>·</span>}
                <span style={{ fontSize: '0.83rem', color: '#374151', fontWeight: 500 }}>{s}</span>
              </React.Fragment>
            ))}
          </div>
        </section>
      )}

      {hasHobbies && (
        <section>
          <SectionTitle>Interests</SectionTitle>
          <p style={{ fontSize: '0.83rem', color: '#6B7280' }}>{hobbies.join(' · ')}</p>
        </section>
      )}
    </div>
  );
});

export default ProfessionalTemplate;
