import React, { memo } from 'react';
// TECH: Developer-focused, monospace accents, code-style section headers
export default memo(function TechTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const hasProj = projects.some(pr => pr.name);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);
  const mono = "'Roboto Mono', 'Courier New', monospace";

  const Sec = ({ children }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
      <span style={{ fontFamily: mono, fontSize: '0.75rem', color: primaryColor, fontWeight: 700 }}>{'>'}</span>
      <h2 style={{ fontFamily: mono, fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#374151' }}>{children}</h2>
      <div style={{ flex: 1, height: '1px', background: primaryColor + '30' }} />
    </div>
  );

  return (
    <div style={{ fontFamily, color: '#111', background: '#FAFAFA' }}>
      <header style={{ background: '#0F172A', padding: '2rem 2.5rem', color: 'white' }}>
        <div style={{ fontFamily: mono, fontSize: '0.75rem', color: primaryColor, marginBottom: '0.5rem' }}>{'// resume.json'}</div>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'white', marginBottom: '0.25rem' }}>{p.fullName || 'Your Name'}</h1>
        {p.jobTitle && <div style={{ fontFamily: mono, fontSize: '0.85rem', color: primaryColor, marginBottom: '0.75rem' }}>{`<${p.jobTitle} />`}</div>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem', fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', fontFamily: mono }}>
          {contact.map((c, i) => <span key={i}>{c}</span>)}
        </div>
      </header>
      <div style={{ padding: '2rem 2.5rem' }}>
        {p.summary && <section style={{ marginBottom: '1.5rem' }}>
          <Sec>about_me</Sec>
          <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.75, paddingLeft: '1.25rem', borderLeft: `2px solid ${primaryColor}30` }}>{p.summary}</p>
        </section>}
        {hasExp && <section style={{ marginBottom: '1.5rem' }}>
          <Sec>work_experience</Sec>
          {experience.map(exp => (exp.company || exp.position) && <div key={exp.id} style={{ marginBottom: '1.1rem', paddingLeft: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '0.92rem' }}>{exp.position}</strong>
              <span style={{ fontFamily: mono, fontSize: '0.7rem', color: primaryColor }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' → ')}</span>
            </div>
            {exp.company && <div style={{ fontFamily: mono, fontSize: '0.8rem', color: '#6B7280', marginTop: '0.1rem' }}>{`@${exp.company}`}</div>}
            {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.4rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
          </div>)}
        </section>}
        {hasProj && <section style={{ marginBottom: '1.5rem' }}>
          <Sec>projects</Sec>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', paddingLeft: '1.25rem' }}>
            {projects.map(pr => pr.name && <div key={pr.id} style={{ background: 'white', border: `1px solid ${primaryColor}25`, borderRadius: '8px', padding: '0.85rem' }}>
              <strong style={{ fontSize: '0.85rem', fontFamily: mono }}>{pr.name}</strong>
              {pr.url && <div style={{ fontSize: '0.7rem', color: primaryColor, fontFamily: mono, marginTop: '0.15rem' }}>{pr.url}</div>}
              {pr.description && <p style={{ fontSize: '0.78rem', color: '#4B5563', marginTop: '0.35rem' }}>{pr.description}</p>}
            </div>)}
          </div>
        </section>}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {skills.length > 0 && <section>
            <Sec>skills</Sec>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingLeft: '1.25rem' }}>
              {skills.map((s, i) => <span key={i} style={{ fontFamily: mono, fontSize: '0.72rem', padding: '0.2rem 0.6rem', borderRadius: '4px', background: primaryColor + '15', color: primaryColor, border: `1px solid ${primaryColor}30` }}>{s}</span>)}
            </div>
          </section>}
          {hasEdu && <section>
            <Sec>education</Sec>
            {education.map(edu => (edu.school || edu.degree) && <div key={edu.id} style={{ paddingLeft: '1.25rem', marginBottom: '0.75rem' }}>
              <strong style={{ fontSize: '0.88rem' }}>{edu.degree}</strong>
              {edu.school && <div style={{ fontSize: '0.8rem', color: '#6B7280' }}>{edu.school}</div>}
            </div>)}
          </section>}
        </div>
      </div>
    </div>
  );
});
