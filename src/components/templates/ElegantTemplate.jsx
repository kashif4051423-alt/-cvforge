import React, { memo } from 'react';
// ELEGANT: Left accent bar, serif-inspired, centered name, refined spacing
export default memo(function ElegantTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const hasProj = projects.some(pr => pr.name);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);

  return (
    <div style={{ fontFamily, color: '#1a1a1a', display: 'flex', minHeight: '1123px' }}>
      {/* Left accent bar */}
      <div style={{ width: '6px', background: primaryColor, flexShrink: 0 }} />
      <div style={{ flex: 1, padding: '2.5rem 2.5rem 2rem 2rem' }}>
        {/* Header */}
        <header style={{ borderBottom: `1px solid #E5E7EB`, paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 300, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#111', marginBottom: '0.3rem' }}>{p.fullName || 'Your Name'}</h1>
          {p.jobTitle && <div style={{ fontSize: '0.9rem', color: primaryColor, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{p.jobTitle}</div>}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem', fontSize: '0.78rem', color: '#6B7280' }}>
            {contact.map((c, i) => <span key={i}>{c}</span>)}
          </div>
        </header>

        {p.summary && <section style={{ marginBottom: '1.5rem' }}>
          <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.8, fontStyle: 'italic', borderLeft: `3px solid ${primaryColor}`, paddingLeft: '1rem' }}>{p.summary}</p>
        </section>}

        {hasExp && <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.18em', color: primaryColor, marginBottom: '1rem' }}>Experience</h2>
          {experience.map(exp => (exp.company || exp.position) && <div key={exp.id} style={{ marginBottom: '1rem', paddingLeft: '1rem', borderLeft: `1px solid ${primaryColor}30` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '0.92rem' }}>{exp.position}</strong>
              <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
            </div>
            {exp.company && <div style={{ fontSize: '0.83rem', color: primaryColor, marginTop: '0.1rem' }}>{exp.company}</div>}
            {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.35rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
          </div>)}
        </section>}

        {hasEdu && <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.18em', color: primaryColor, marginBottom: '1rem' }}>Education</h2>
          {education.map(edu => (edu.school || edu.degree) && <div key={edu.id} style={{ marginBottom: '0.85rem', paddingLeft: '1rem', borderLeft: `1px solid ${primaryColor}30` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '0.92rem' }}>{edu.degree}</strong>
              <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>{[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}</span>
            </div>
            {edu.school && <div style={{ fontSize: '0.83rem', color: '#4B5563' }}>{edu.school}</div>}
          </div>)}
        </section>}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {skills.length > 0 && <section>
            <h2 style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.18em', color: primaryColor, marginBottom: '0.75rem' }}>Skills</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {skills.map((s, i) => <span key={i} style={{ fontSize: '0.78rem', padding: '0.2rem 0.65rem', borderRadius: '9999px', background: primaryColor + '15', color: primaryColor, fontWeight: 500 }}>{s}</span>)}
            </div>
          </section>}
          {hobbies.length > 0 && <section>
            <h2 style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.18em', color: primaryColor, marginBottom: '0.75rem' }}>Interests</h2>
            <p style={{ fontSize: '0.83rem', color: '#6B7280' }}>{hobbies.join(' · ')}</p>
          </section>}
        </div>
      </div>
    </div>
  );
});
