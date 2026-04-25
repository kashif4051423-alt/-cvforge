import React, { memo } from 'react';
// STARTUP: Casual, modern, emoji-accented, startup-friendly
export default memo(function StartupTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const hasProj = projects.some(pr => pr.name);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);

  const icons = { Experience: '💼', Education: '🎓', Projects: '🚀', Skills: '⚡', Interests: '🎯', Summary: '👋' };

  const Sec = ({ id, children }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
      <span style={{ fontSize: '1rem' }}>{icons[id] || '•'}</span>
      <h2 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#111' }}>{id}</h2>
      <div style={{ flex: 1, height: '2px', background: primaryColor + '25', borderRadius: '1px' }} />
    </div>
  );

  return (
    <div style={{ fontFamily, color: '#111' }}>
      <header style={{ padding: '2rem 2.5rem', background: `linear-gradient(135deg, ${primaryColor}10, ${primaryColor}05)`, borderBottom: `3px solid ${primaryColor}`, marginBottom: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: primaryColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', fontWeight: 800, color: 'white', flexShrink: 0 }}>
            {(p.fullName || 'Y').charAt(0)}
          </div>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#111', marginBottom: '0.2rem' }}>{p.fullName || 'Your Name'}</h1>
            {p.jobTitle && <div style={{ fontSize: '0.95rem', color: primaryColor, fontWeight: 600 }}>{p.jobTitle}</div>}
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.25rem', fontSize: '0.78rem', color: '#6B7280', marginTop: '1rem' }}>
          {contact.map((c, i) => <span key={i}>{c}</span>)}
        </div>
      </header>
      <div style={{ padding: '0 2.5rem 2rem' }}>
        {p.summary && <section style={{ marginBottom: '1.5rem' }}><Sec id="Summary" />
          <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.75 }}>{p.summary}</p>
        </section>}
        {hasExp && <section style={{ marginBottom: '1.5rem' }}><Sec id="Experience" />
          {experience.map(exp => (exp.company || exp.position) && <div key={exp.id} style={{ marginBottom: '1rem', padding: '0.85rem', background: '#F8FAFC', borderRadius: '10px', border: '1px solid #E5E7EB' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '0.92rem' }}>{exp.position}</strong>
              <span style={{ fontSize: '0.72rem', background: primaryColor, color: 'white', padding: '0.15rem 0.6rem', borderRadius: '9999px', fontWeight: 600 }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
            </div>
            {exp.company && <div style={{ fontSize: '0.83rem', color: primaryColor, fontWeight: 700, marginTop: '0.1rem' }}>{exp.company}</div>}
            {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.4rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
          </div>)}
        </section>}
        {hasProj && <section style={{ marginBottom: '1.5rem' }}><Sec id="Projects" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            {projects.map(pr => pr.name && <div key={pr.id} style={{ padding: '0.85rem', background: primaryColor + '08', borderRadius: '10px', border: `1px solid ${primaryColor}20` }}>
              <strong style={{ fontSize: '0.88rem' }}>{pr.name}</strong>
              {pr.url && <div style={{ fontSize: '0.72rem', color: primaryColor, marginTop: '0.1rem' }}>{pr.url}</div>}
              {pr.description && <p style={{ fontSize: '0.78rem', color: '#4B5563', marginTop: '0.3rem' }}>{pr.description}</p>}
            </div>)}
          </div>
        </section>}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {skills.length > 0 && <section><Sec id="Skills" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {skills.map((s, i) => <span key={i} style={{ fontSize: '0.78rem', padding: '0.25rem 0.7rem', borderRadius: '9999px', background: primaryColor + '15', color: primaryColor, fontWeight: 600 }}>{s}</span>)}
            </div>
          </section>}
          {hasEdu && <section><Sec id="Education" />
            {education.map(edu => (edu.school || edu.degree) && <div key={edu.id} style={{ marginBottom: '0.75rem' }}>
              <strong style={{ fontSize: '0.88rem' }}>{edu.degree}</strong>
              {edu.school && <div style={{ fontSize: '0.8rem', color: '#6B7280' }}>{edu.school}</div>}
            </div>)}
          </section>}
        </div>
      </div>
    </div>
  );
});
