import React, { memo } from 'react';
// BOXED: Card-based sections with subtle shadows and rounded corners
export default memo(function BoxedTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const hasProj = projects.some(pr => pr.name);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);

  const Card = ({ title, children }) => (
    <div style={{ background: 'white', border: '1px solid #E5E7EB', borderRadius: '12px', padding: '1.25rem', marginBottom: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
      <h2 style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: primaryColor, marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{ width: '3px', height: '14px', background: primaryColor, borderRadius: '2px' }} />{title}
      </h2>
      {children}
    </div>
  );

  return (
    <div style={{ fontFamily, color: '#111', background: '#F8FAFC', padding: '2rem' }}>
      {/* Header card */}
      <div style={{ background: `linear-gradient(135deg, ${primaryColor}15, ${primaryColor}05)`, border: `1px solid ${primaryColor}25`, borderRadius: '16px', padding: '1.75rem', marginBottom: '1rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#111', marginBottom: '0.25rem' }}>{p.fullName || 'Your Name'}</h1>
        {p.jobTitle && <div style={{ fontSize: '1rem', color: primaryColor, fontWeight: 600, marginBottom: '0.75rem' }}>{p.jobTitle}</div>}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.5rem 1.25rem', fontSize: '0.78rem', color: '#6B7280' }}>
          {contact.map((c, i) => <span key={i}>{c}</span>)}
        </div>
      </div>
      {p.summary && <Card title="Summary"><p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.75 }}>{p.summary}</p></Card>}
      {hasExp && <Card title="Experience">
        {experience.map(exp => (exp.company || exp.position) && <div key={exp.id} style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #F3F4F6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <strong style={{ fontSize: '0.92rem' }}>{exp.position}</strong>
            <span style={{ fontSize: '0.72rem', color: '#6B7280' }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
          </div>
          {exp.company && <div style={{ fontSize: '0.83rem', color: primaryColor, fontWeight: 600 }}>{exp.company}</div>}
          {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.35rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
        </div>)}
      </Card>}
      {hasEdu && <Card title="Education">
        {education.map(edu => (edu.school || edu.degree) && <div key={edu.id} style={{ marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <strong style={{ fontSize: '0.92rem' }}>{edu.degree}</strong>
            <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}</span>
          </div>
          {edu.school && <div style={{ fontSize: '0.83rem', color: '#4B5563' }}>{edu.school}</div>}
        </div>)}
      </Card>}
      <div style={{ display: 'grid', gridTemplateColumns: hasProj ? '1fr 1fr' : '1fr', gap: '1rem' }}>
        {skills.length > 0 && <Card title="Skills">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {skills.map((s, i) => <span key={i} style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '6px', background: primaryColor + '15', color: primaryColor, fontWeight: 500 }}>{s}</span>)}
          </div>
        </Card>}
        {hasProj && <Card title="Projects">
          {projects.map(pr => pr.name && <div key={pr.id} style={{ marginBottom: '0.65rem' }}>
            <strong style={{ fontSize: '0.85rem' }}>{pr.name}</strong>
            {pr.url && <div style={{ fontSize: '0.72rem', color: primaryColor }}>{pr.url}</div>}
            {pr.description && <p style={{ fontSize: '0.78rem', color: '#6B7280', marginTop: '0.15rem' }}>{pr.description}</p>}
          </div>)}
        </Card>}
      </div>
    </div>
  );
});
