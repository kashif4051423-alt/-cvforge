import React, { memo } from 'react';
// BOLD: Full-width colored header with large name, skills as progress-style bars
export default memo(function BoldTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const hasProj = projects.some(pr => pr.name);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);

  const SectionTitle = ({ children }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
      <div style={{ width: '4px', height: '20px', background: primaryColor, borderRadius: '2px' }} />
      <h2 style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#111' }}>{children}</h2>
    </div>
  );

  return (
    <div style={{ fontFamily, color: '#111' }}>
      <header style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}cc)`, padding: '2.5rem', color: 'white', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <h1 style={{ fontSize: '3rem', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: '0.4rem', position: 'relative' }}>{p.fullName || 'Your Name'}</h1>
        {p.jobTitle && <div style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.8)', fontWeight: 400, marginBottom: '1rem', position: 'relative' }}>{p.jobTitle}</div>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)', position: 'relative' }}>
          {contact.map((c, i) => <span key={i}>{c}</span>)}
        </div>
      </header>

      <div style={{ padding: '2rem 2.5rem', display: 'grid', gridTemplateColumns: '1fr 240px', gap: '2rem' }}>
        <div>
          {p.summary && <section style={{ marginBottom: '1.5rem' }}>
            <SectionTitle>About</SectionTitle>
            <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.75 }}>{p.summary}</p>
          </section>}
          {hasExp && <section style={{ marginBottom: '1.5rem' }}>
            <SectionTitle>Experience</SectionTitle>
            {experience.map(exp => (exp.company || exp.position) && <div key={exp.id} style={{ marginBottom: '1.1rem', paddingBottom: '1.1rem', borderBottom: '1px solid #F3F4F6' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.95rem' }}>{exp.position}</strong>
                <span style={{ fontSize: '0.72rem', background: primaryColor + '15', color: primaryColor, padding: '0.15rem 0.5rem', borderRadius: '4px', fontWeight: 600 }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
              </div>
              {exp.company && <div style={{ fontSize: '0.83rem', color: primaryColor, fontWeight: 700, marginTop: '0.1rem' }}>{exp.company}</div>}
              {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.4rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
            </div>)}
          </section>}
          {hasEdu && <section>
            <SectionTitle>Education</SectionTitle>
            {education.map(edu => (edu.school || edu.degree) && <div key={edu.id} style={{ marginBottom: '0.85rem' }}>
              <strong style={{ fontSize: '0.92rem' }}>{edu.degree}</strong>
              {edu.school && <div style={{ fontSize: '0.83rem', color: '#6B7280' }}>{edu.school}</div>}
              <div style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>{[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}</div>
            </div>)}
          </section>}
        </div>
        <div>
          {skills.length > 0 && <section style={{ marginBottom: '1.5rem' }}>
            <SectionTitle>Skills</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {skills.map((s, i) => <div key={i}>
                <div style={{ fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.25rem' }}>{s}</div>
                <div style={{ height: '4px', background: '#F3F4F6', borderRadius: '9999px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${70 + (i * 7) % 30}%`, background: primaryColor, borderRadius: '9999px' }} />
                </div>
              </div>)}
            </div>
          </section>}
          {hasProj && <section style={{ marginBottom: '1.5rem' }}>
            <SectionTitle>Projects</SectionTitle>
            {projects.map(pr => pr.name && <div key={pr.id} style={{ marginBottom: '0.75rem' }}>
              <strong style={{ fontSize: '0.85rem' }}>{pr.name}</strong>
              {pr.url && <div style={{ fontSize: '0.72rem', color: primaryColor }}>{pr.url}</div>}
              {pr.description && <p style={{ fontSize: '0.78rem', color: '#6B7280', marginTop: '0.2rem' }}>{pr.description}</p>}
            </div>)}
          </section>}
          {hobbies.length > 0 && <section>
            <SectionTitle>Interests</SectionTitle>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {hobbies.map((h, i) => <span key={i} style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '9999px', border: `1px solid ${primaryColor}40`, color: primaryColor }}>{h}</span>)}
            </div>
          </section>}
        </div>
      </div>
    </div>
  );
});
