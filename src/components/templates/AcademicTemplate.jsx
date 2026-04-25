import React, { memo } from 'react';
// ACADEMIC: Research-focused, publication-ready, formal serif style
export default memo(function AcademicTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const hasProj = projects.some(pr => pr.name);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);
  const serif = "'Georgia', 'Times New Roman', serif";

  const Sec = ({ children }) => (
    <div style={{ marginBottom: '0.85rem' }}>
      <h2 style={{ fontFamily: serif, fontSize: '1rem', fontWeight: 700, color: '#111', marginBottom: '0.3rem' }}>{children}</h2>
      <div style={{ height: '2px', background: '#111' }} />
    </div>
  );

  return (
    <div style={{ fontFamily: serif, color: '#111', lineHeight: 1.6 }}>
      <header style={{ textAlign: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '2px solid #111' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '0.02em', marginBottom: '0.25rem' }}>{p.fullName || 'Your Name'}</h1>
        {p.jobTitle && <div style={{ fontSize: '0.9rem', color: '#374151', fontStyle: 'italic', marginBottom: '0.5rem' }}>{p.jobTitle}</div>}
        <div style={{ fontSize: '0.78rem', color: '#6B7280' }}>{contact.join(' | ')}</div>
      </header>
      {p.summary && <section style={{ marginBottom: '1.25rem' }}>
        <Sec>Research Interests</Sec>
        <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.8, textAlign: 'justify', marginTop: '0.5rem' }}>{p.summary}</p>
      </section>}
      {hasEdu && <section style={{ marginBottom: '1.25rem' }}>
        <Sec>Education</Sec>
        {education.map(edu => (edu.school || edu.degree) && <div key={edu.id} style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.25rem' }}>
          <div>
            <strong style={{ fontSize: '0.92rem' }}>{edu.degree}</strong>
            {edu.school && <div style={{ fontSize: '0.85rem', fontStyle: 'italic', color: '#374151' }}>{edu.school}</div>}
            {edu.description && <div style={{ fontSize: '0.8rem', color: '#6B7280' }}>{edu.description}</div>}
          </div>
          <span style={{ fontSize: '0.82rem', color: '#374151' }}>{[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}</span>
        </div>)}
      </section>}
      {hasExp && <section style={{ marginBottom: '1.25rem' }}>
        <Sec>Academic & Professional Experience</Sec>
        {experience.map(exp => (exp.company || exp.position) && <div key={exp.id} style={{ marginTop: '0.85rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div>
              <strong style={{ fontSize: '0.92rem' }}>{exp.position}</strong>
              {exp.company && <span style={{ fontSize: '0.88rem', fontStyle: 'italic', color: '#374151' }}>, {exp.company}</span>}
            </div>
            <span style={{ fontSize: '0.82rem', color: '#374151' }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
          </div>
          {exp.description && <p style={{ fontSize: '0.83rem', color: '#374151', marginTop: '0.35rem', whiteSpace: 'pre-line', lineHeight: 1.7 }}>{exp.description}</p>}
        </div>)}
      </section>}
      {hasProj && <section style={{ marginBottom: '1.25rem' }}>
        <Sec>Publications & Projects</Sec>
        {projects.map(pr => pr.name && <div key={pr.id} style={{ marginTop: '0.75rem' }}>
          <strong style={{ fontSize: '0.88rem' }}>{pr.name}</strong>
          {pr.url && <span style={{ fontSize: '0.8rem', color: '#6B7280' }}> — {pr.url}</span>}
          {pr.description && <p style={{ fontSize: '0.83rem', color: '#374151', marginTop: '0.2rem' }}>{pr.description}</p>}
        </div>)}
      </section>}
      {skills.length > 0 && <section>
        <Sec>Technical Skills</Sec>
        <p style={{ fontSize: '0.875rem', color: '#374151', marginTop: '0.5rem' }}>{skills.join(', ')}</p>
      </section>}
    </div>
  );
});
