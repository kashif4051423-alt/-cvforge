import React, { memo } from 'react';
// EXECUTIVE: Dark top banner, two-column body, bold section numbers
export default memo(function ExecutiveTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const hasProj = projects.some(pr => pr.name);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);

  const Sec = ({ num, title }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
      <span style={{ fontSize: '1.5rem', fontWeight: 800, color: primaryColor, opacity: 0.25, lineHeight: 1 }}>{String(num).padStart(2,'0')}</span>
      <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#374151' }}>{title}</span>
      <div style={{ flex: 1, height: '1px', background: '#E5E7EB' }} />
    </div>
  );

  return (
    <div style={{ fontFamily, color: '#111' }}>
      <header style={{ background: '#0F172A', color: 'white', padding: '2rem 2.5rem', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>{p.fullName || 'Your Name'}</h1>
        {p.jobTitle && <div style={{ fontSize: '1rem', color: primaryColor, fontWeight: 600, marginBottom: '0.75rem' }}>{p.jobTitle}</div>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)' }}>
          {contact.map((c, i) => <span key={i}>{c}</span>)}
        </div>
      </header>
      <div style={{ padding: '0 2.5rem 2rem', display: 'grid', gridTemplateColumns: '1fr 280px', gap: '2rem' }}>
        <div>
          {p.summary && <><Sec num={1} title="Profile" /><p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.75, marginBottom: '1.5rem' }}>{p.summary}</p></>}
          {hasExp && <><Sec num={2} title="Experience" />
            {experience.map(exp => (exp.company || exp.position) && <div key={exp.id} style={{ marginBottom: '1.1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.92rem' }}>{exp.position}</strong>
                <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
              </div>
              {exp.company && <div style={{ fontSize: '0.83rem', color: primaryColor, fontWeight: 600 }}>{exp.company}</div>}
              {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.35rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
            </div>)}
          </>}
          {hasEdu && <><Sec num={3} title="Education" />
            {education.map(edu => (edu.school || edu.degree) && <div key={edu.id} style={{ marginBottom: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.92rem' }}>{edu.degree}</strong>
                <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}</span>
              </div>
              {edu.school && <div style={{ fontSize: '0.83rem', color: '#4B5563' }}>{edu.school}</div>}
            </div>)}
          </>}
        </div>
        <div>
          {skills.length > 0 && <><Sec num={4} title="Skills" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.5rem' }}>
              {skills.map((s, i) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: primaryColor, flexShrink: 0 }} />{s}
              </div>)}
            </div>
          </>}
          {hasProj && <><Sec num={5} title="Projects" />
            {projects.map(pr => pr.name && <div key={pr.id} style={{ marginBottom: '0.75rem' }}>
              <strong style={{ fontSize: '0.85rem' }}>{pr.name}</strong>
              {pr.url && <div style={{ fontSize: '0.72rem', color: primaryColor }}>{pr.url}</div>}
              {pr.description && <p style={{ fontSize: '0.78rem', color: '#6B7280', marginTop: '0.2rem' }}>{pr.description}</p>}
            </div>)}
          </>}
          {hobbies.length > 0 && <><Sec num={6} title="Interests" /><p style={{ fontSize: '0.82rem', color: '#6B7280' }}>{hobbies.join(' · ')}</p></>}
        </div>
      </div>
    </div>
  );
});
