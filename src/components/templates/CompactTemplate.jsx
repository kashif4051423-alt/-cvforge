import React, { memo } from 'react';
// COMPACT: Dense single-column, small fonts, max info on one page, ATS-friendly
export default memo(function CompactTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const hasProj = projects.some(pr => pr.name);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);

  const HR = () => <div style={{ height: '1px', background: '#E5E7EB', margin: '0.75rem 0' }} />;
  const Label = ({ children }) => <span style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: primaryColor }}>{children}</span>;

  return (
    <div style={{ fontFamily, color: '#111', fontSize: '0.82rem', lineHeight: 1.5 }}>
      <header style={{ textAlign: 'center', marginBottom: '0.75rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#111', marginBottom: '0.2rem' }}>{p.fullName || 'Your Name'}</h1>
        {p.jobTitle && <div style={{ fontSize: '0.85rem', color: primaryColor, fontWeight: 600, marginBottom: '0.4rem' }}>{p.jobTitle}</div>}
        <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>{contact.join(' | ')}</div>
      </header>
      <HR />
      {p.summary && <><div style={{ marginBottom: '0.75rem' }}><Label>Summary</Label><p style={{ marginTop: '0.25rem', color: '#374151', lineHeight: 1.6 }}>{p.summary}</p></div><HR /></>}
      {hasExp && <><div style={{ marginBottom: '0.75rem' }}><Label>Experience</Label>
        {experience.map(exp => (exp.company || exp.position) && <div key={exp.id} style={{ marginTop: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700 }}>{exp.position}{exp.company ? `, ${exp.company}` : ''}</span>
            <span style={{ color: '#6B7280', fontSize: '0.75rem' }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
          </div>
          {exp.description && <p style={{ color: '#4B5563', marginTop: '0.2rem', whiteSpace: 'pre-line' }}>{exp.description}</p>}
        </div>)}
      </div><HR /></>}
      {hasEdu && <><div style={{ marginBottom: '0.75rem' }}><Label>Education</Label>
        {education.map(edu => (edu.school || edu.degree) && <div key={edu.id} style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
          <span><strong>{edu.degree}</strong>{edu.school ? `, ${edu.school}` : ''}</span>
          <span style={{ color: '#6B7280', fontSize: '0.75rem' }}>{[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}</span>
        </div>)}
      </div><HR /></>}
      {hasProj && <><div style={{ marginBottom: '0.75rem' }}><Label>Projects</Label>
        {projects.map(pr => pr.name && <div key={pr.id} style={{ marginTop: '0.4rem' }}>
          <strong>{pr.name}</strong>{pr.url ? ` — ${pr.url}` : ''}
          {pr.description && <p style={{ color: '#4B5563', marginTop: '0.1rem' }}>{pr.description}</p>}
        </div>)}
      </div><HR /></>}
      {skills.length > 0 && <div style={{ marginBottom: '0.5rem' }}><Label>Skills</Label><p style={{ marginTop: '0.25rem', color: '#374151' }}>{skills.join(' · ')}</p></div>}
      {hobbies.length > 0 && <div><Label>Interests</Label><p style={{ marginTop: '0.25rem', color: '#6B7280' }}>{hobbies.join(' · ')}</p></div>}
    </div>
  );
});
