import React, { memo } from 'react';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

const ClassicTemplate = memo(function ClassicTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;

  const name  = p.fullName  || 'Your Name';
  const title = p.jobTitle  || '';

  const hasExp      = experience.some(e => e.company || e.position);
  const hasEdu      = education.some(e => e.school || e.degree);
  const hasProjects = projects.length > 0 && projects.some(pr => pr.name);
  const hasSkills   = skills.length > 0;
  const hasHobbies  = hobbies.length > 0;

  const contactItems = [
    { Icon: Mail,         val: p.email    },
    { Icon: Phone,        val: p.phone    },
    { Icon: MapPin,       val: p.location },
    { Icon: ExternalLink, val: p.website  },
  ].filter(c => c.val);

  const SectionTitle = ({ children }) => (
    <div style={{ marginBottom: '0.85rem' }}>
      <h2 style={{
        fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase',
        letterSpacing: '0.14em', color: primaryColor, marginBottom: '0.3rem',
      }}>{children}</h2>
      <div style={{ height: '2px', background: primaryColor, opacity: 0.25, borderRadius: 1 }} />
    </div>
  );

  return (
    <div style={{ fontFamily, color: '#1a1a1a', lineHeight: 1.55 }}>

      {/* Header */}
      <header style={{ borderBottom: `3px solid #111`, paddingBottom: '1.1rem', marginBottom: '1.4rem' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '0.25rem', color: '#111' }}>
          {name}
        </h1>
        {title && (
          <div style={{ fontSize: '1rem', fontWeight: 600, color: primaryColor, marginBottom: '0.65rem' }}>
            {title}
          </div>
        )}
        {contactItems.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.25rem' }}>
            {contactItems.map(({ Icon, val }, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem', color: '#555' }}>
                <Icon size={11} style={{ opacity: 0.6 }} />{val}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Summary */}
      {p.summary && (
        <section style={{ marginBottom: '1.25rem' }}>
          <SectionTitle>Professional Summary</SectionTitle>
          <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.75 }}>{p.summary}</p>
        </section>
      )}

      {/* Experience */}
      {hasExp && (
        <section style={{ marginBottom: '1.25rem' }}>
          <SectionTitle>Experience</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {experience.map(exp => (exp.company || exp.position) && (
              <div key={exp.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.25rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111' }}>{exp.position}</span>
                  <span style={{ fontSize: '0.75rem', color: '#6B7280', fontStyle: 'italic' }}>
                    {[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}
                  </span>
                </div>
                {exp.company && <div style={{ fontSize: '0.83rem', fontWeight: 600, color: primaryColor, marginTop: '0.1rem' }}>{exp.company}</div>}
                {exp.description && <p style={{ fontSize: '0.82rem', color: '#374151', marginTop: '0.35rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {hasEdu && (
        <section style={{ marginBottom: '1.25rem' }}>
          <SectionTitle>Education</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {education.map(edu => (edu.school || edu.degree) && (
              <div key={edu.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.25rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111' }}>{edu.degree}</span>
                  <span style={{ fontSize: '0.75rem', color: '#6B7280', fontStyle: 'italic' }}>
                    {[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}
                  </span>
                </div>
                {edu.school && <div style={{ fontSize: '0.83rem', color: '#4B5563', marginTop: '0.1rem' }}>{edu.school}</div>}
                {edu.description && <p style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: '0.25rem' }}>{edu.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {hasProjects && (
        <section style={{ marginBottom: '1.25rem' }}>
          <SectionTitle>Projects</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {projects.map(pr => pr.name && (
              <div key={pr.id}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111' }}>{pr.name}</span>
                  {pr.url && (
                    <span style={{ fontSize: '0.75rem', color: primaryColor, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                      <ExternalLink size={10} />{pr.url}
                    </span>
                  )}
                </div>
                {pr.description && <p style={{ fontSize: '0.82rem', color: '#374151', marginTop: '0.25rem', lineHeight: 1.6 }}>{pr.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {hasSkills && (
        <section style={{ marginBottom: hasHobbies ? '1.25rem' : 0 }}>
          <SectionTitle>Skills</SectionTitle>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {skills.map((s, i) => (
              <span key={i} style={{
                background: primaryColor + '14', color: primaryColor,
                border: `1px solid ${primaryColor}28`,
                padding: '0.18rem 0.65rem', borderRadius: '9999px',
                fontSize: '0.78rem', fontWeight: 500,
              }}>{s}</span>
            ))}
          </div>
        </section>
      )}

      {/* Interests */}
      {hasHobbies && (
        <section>
          <SectionTitle>Interests</SectionTitle>
          <p style={{ fontSize: '0.83rem', color: '#4B5563' }}>{hobbies.join(' · ')}</p>
        </section>
      )}
    </div>
  );
});

export default ClassicTemplate;
