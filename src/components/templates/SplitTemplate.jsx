import React, { memo } from 'react';
// SPLIT: True 50/50 split — left dark, right light, name spans full width
export default memo(function SplitTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const hasProj = projects.some(pr => pr.name);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);

  return (
    <div style={{ fontFamily, color: '#111', minHeight: '1123px' }}>
      {/* Full-width header */}
      <header style={{ background: '#111', color: 'white', padding: '2rem 2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.2rem' }}>{p.fullName || 'Your Name'}</h1>
          {p.jobTitle && <div style={{ fontSize: '1rem', color: primaryColor, fontWeight: 600 }}>{p.jobTitle}</div>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', textAlign: 'right' }}>
          {contact.map((c, i) => <span key={i} style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)' }}>{c}</span>)}
        </div>
      </header>

      {/* Split body */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '900px' }}>
        {/* Left — dark */}
        <div style={{ background: '#1E293B', color: 'white', padding: '2rem 1.75rem' }}>
          {p.summary && <section style={{ marginBottom: '1.75rem' }}>
            <h2 style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.16em', color: primaryColor, marginBottom: '0.75rem' }}>About</h2>
            <p style={{ fontSize: '0.83rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.75 }}>{p.summary}</p>
          </section>}
          {skills.length > 0 && <section style={{ marginBottom: '1.75rem' }}>
            <h2 style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.16em', color: primaryColor, marginBottom: '0.75rem' }}>Skills</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {skills.map((s, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.85)' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: primaryColor, flexShrink: 0 }} />{s}
              </div>)}
            </div>
          </section>}
          {hasEdu && <section>
            <h2 style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.16em', color: primaryColor, marginBottom: '0.75rem' }}>Education</h2>
            {education.map(edu => (edu.school || edu.degree) && <div key={edu.id} style={{ marginBottom: '0.85rem' }}>
              <strong style={{ fontSize: '0.88rem', color: 'white' }}>{edu.degree}</strong>
              {edu.school && <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.65)' }}>{edu.school}</div>}
              <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)' }}>{[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}</div>
            </div>)}
          </section>}
          {hobbies.length > 0 && <section style={{ marginTop: '1.75rem' }}>
            <h2 style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.16em', color: primaryColor, marginBottom: '0.75rem' }}>Interests</h2>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.65)' }}>{hobbies.join(' · ')}</p>
          </section>}
        </div>

        {/* Right — light */}
        <div style={{ background: 'white', padding: '2rem 1.75rem' }}>
          {hasExp && <section style={{ marginBottom: '1.75rem' }}>
            <h2 style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.16em', color: primaryColor, borderBottom: `2px solid ${primaryColor}`, paddingBottom: '0.35rem', marginBottom: '1rem' }}>Experience</h2>
            {experience.map(exp => (exp.company || exp.position) && <div key={exp.id} style={{ marginBottom: '1.1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.92rem' }}>{exp.position}</strong>
                <span style={{ fontSize: '0.72rem', color: '#6B7280' }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
              </div>
              {exp.company && <div style={{ fontSize: '0.83rem', color: primaryColor, fontWeight: 600 }}>{exp.company}</div>}
              {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.35rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
            </div>)}
          </section>}
          {hasProj && <section>
            <h2 style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.16em', color: primaryColor, borderBottom: `2px solid ${primaryColor}`, paddingBottom: '0.35rem', marginBottom: '1rem' }}>Projects</h2>
            {projects.map(pr => pr.name && <div key={pr.id} style={{ marginBottom: '0.85rem' }}>
              <strong style={{ fontSize: '0.88rem' }}>{pr.name}</strong>
              {pr.url && <div style={{ fontSize: '0.72rem', color: primaryColor }}>{pr.url}</div>}
              {pr.description && <p style={{ fontSize: '0.8rem', color: '#4B5563', marginTop: '0.2rem' }}>{pr.description}</p>}
            </div>)}
          </section>}
        </div>
      </div>
    </div>
  );
});
