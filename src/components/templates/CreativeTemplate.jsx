import React, { memo } from 'react';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

const TimelineItem = memo(function TimelineItem({ children, primaryColor, isLast }) {
  return (
    <div style={{ display: 'flex', gap: '0.85rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <div style={{
          width: '11px', height: '11px', borderRadius: '50%',
          background: primaryColor, border: '2px solid white',
          boxShadow: `0 0 0 2px ${primaryColor}`, marginTop: '3px', flexShrink: 0,
        }} />
        {!isLast && <div style={{ width: '2px', flex: 1, background: primaryColor + '22', marginTop: '3px' }} />}
      </div>
      <div style={{ flex: 1, paddingBottom: isLast ? 0 : '1.1rem' }}>{children}</div>
    </div>
  );
});

const CreativeTemplate = memo(function CreativeTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;

  const name  = p.fullName || 'Your Name';
  const title = p.jobTitle || '';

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
    <h2 style={{
      fontSize: '0.95rem', fontWeight: 700, color: '#111',
      marginBottom: '0.9rem', paddingBottom: '0.35rem',
      borderBottom: `3px solid ${primaryColor}`, display: 'inline-block',
    }}>{children}</h2>
  );

  const validExp = experience.filter(e => e.company || e.position);
  const validEdu = education.filter(e => e.school || e.degree);
  const validProj = projects.filter(pr => pr.name);

  return (
    <div style={{ fontFamily, color: '#1a1a1a', lineHeight: 1.5 }}>

      {/* Header band */}
      <header style={{
        background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryColor}cc 100%)`,
        padding: '1.75rem 2.25rem 1.5rem',
        marginBottom: '1.75rem',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: '-30px', top: '-30px', width: '140px', height: '140px', borderRadius: '50%', background: 'rgba(255,255,255,0.07)' }} />
        <div style={{ position: 'absolute', right: '50px', bottom: '-50px', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'white', lineHeight: 1.1, marginBottom: '0.25rem', position: 'relative' }}>{name}</h1>
        {title && <div style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.75)', fontWeight: 400, marginBottom: '0.85rem', position: 'relative' }}>{title}</div>}
        {contactItems.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem 1.1rem', position: 'relative' }}>
            {contactItems.map(({ Icon, val }, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.76rem', color: 'rgba(255,255,255,0.82)' }}>
                <Icon size={10} /><span>{val}</span>
              </div>
            ))}
          </div>
        )}
      </header>

      <div style={{ padding: '0 2.25rem 1.75rem' }}>

        {p.summary && (
          <section style={{ marginBottom: '1.5rem' }}>
            <SectionTitle>About Me</SectionTitle>
            <p style={{ fontSize: '0.875rem', color: '#4B5563', lineHeight: 1.75, marginTop: '0.5rem' }}>{p.summary}</p>
          </section>
        )}

        {hasExp && (
          <section style={{ marginBottom: '1.5rem' }}>
            <SectionTitle>Experience</SectionTitle>
            <div style={{ marginTop: '0.75rem' }}>
              {validExp.map((exp, idx) => (
                <TimelineItem key={exp.id} primaryColor={primaryColor} isLast={idx === validExp.length - 1}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.25rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111' }}>{exp.position}</span>
                    <span style={{ fontSize: '0.7rem', color: primaryColor, background: primaryColor + '14', padding: '0.12rem 0.55rem', borderRadius: '9999px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                      {[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}
                    </span>
                  </div>
                  {exp.company && <div style={{ fontSize: '0.83rem', color: '#6B7280', fontWeight: 500, marginTop: '0.12rem' }}>{exp.company}</div>}
                  {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.4rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
                </TimelineItem>
              ))}
            </div>
          </section>
        )}

        {hasEdu && (
          <section style={{ marginBottom: '1.5rem' }}>
            <SectionTitle>Education</SectionTitle>
            <div style={{ marginTop: '0.75rem' }}>
              {validEdu.map((edu, idx) => (
                <TimelineItem key={edu.id} primaryColor={primaryColor} isLast={idx === validEdu.length - 1}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.25rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111' }}>{edu.degree}</span>
                    <span style={{ fontSize: '0.75rem', color: '#9CA3AF', fontStyle: 'italic' }}>
                      {[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}
                    </span>
                  </div>
                  {edu.school && <div style={{ fontSize: '0.83rem', color: '#6B7280', marginTop: '0.1rem' }}>{edu.school}</div>}
                  {edu.description && <p style={{ fontSize: '0.8rem', color: '#9CA3AF', marginTop: '0.25rem' }}>{edu.description}</p>}
                </TimelineItem>
              ))}
            </div>
          </section>
        )}

        {/* Skills + Projects — two column */}
        <div style={{ display: 'grid', gridTemplateColumns: hasProjects && hasSkills ? '1fr 1fr' : '1fr', gap: '1.5rem' }}>
          {hasSkills && (
            <section>
              <SectionTitle>Skills</SectionTitle>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
                {skills.map((s, i) => (
                  <span key={i} style={{ border: `1.5px solid ${primaryColor}`, color: primaryColor, padding: '0.18rem 0.6rem', borderRadius: '6px', fontSize: '0.76rem', fontWeight: 600 }}>{s}</span>
                ))}
              </div>
            </section>
          )}
          {hasProjects && (
            <section>
              <SectionTitle>Projects</SectionTitle>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '0.5rem' }}>
                {validProj.map(pr => (
                  <div key={pr.id}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#111' }}>{pr.name}</span>
                      {pr.url && <span style={{ fontSize: '0.7rem', color: primaryColor }}>{pr.url}</span>}
                    </div>
                    {pr.description && <p style={{ fontSize: '0.78rem', color: '#4B5563', marginTop: '0.2rem', lineHeight: 1.55 }}>{pr.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {hasHobbies && (
          <section style={{ marginTop: '1.25rem' }}>
            <SectionTitle>Interests</SectionTitle>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
              {hobbies.map((h, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.83rem', color: '#4B5563' }}>
                  <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: primaryColor, flexShrink: 0 }} />{h}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
});

export default CreativeTemplate;
