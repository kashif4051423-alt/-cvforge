import React, { memo } from 'react';
// SIDEBAR-RIGHT: Main content left, narrow right sidebar for skills/contact
export default memo(function SidebarRightTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const hasProj = projects.some(pr => pr.name);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);

  const MainLabel = ({ children }) => <h2 style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: primaryColor, borderBottom: `2px solid ${primaryColor}`, paddingBottom: '0.3rem', marginBottom: '0.85rem' }}>{children}</h2>;
  const SideLabel = ({ children }) => <h3 style={{ fontSize: '0.62rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'rgba(255,255,255,0.55)', borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: '0.3rem', marginBottom: '0.65rem', marginTop: '1.25rem' }}>{children}</h3>;

  return (
    <div style={{ fontFamily, color: '#111', display: 'grid', gridTemplateColumns: '1fr 200px', minHeight: '1123px' }}>
      <main style={{ padding: '2.5rem 2rem 2rem 2.5rem' }}>
        <header style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#111', marginBottom: '0.25rem' }}>{p.fullName || 'Your Name'}</h1>
          {p.jobTitle && <div style={{ fontSize: '1rem', color: primaryColor, fontWeight: 600 }}>{p.jobTitle}</div>}
        </header>
        {p.summary && <section style={{ marginBottom: '1.5rem' }}><MainLabel>Summary</MainLabel><p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.75 }}>{p.summary}</p></section>}
        {hasExp && <section style={{ marginBottom: '1.5rem' }}><MainLabel>Experience</MainLabel>
          {experience.map(exp => (exp.company || exp.position) && <div key={exp.id} style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '0.92rem' }}>{exp.position}</strong>
              <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
            </div>
            {exp.company && <div style={{ fontSize: '0.83rem', color: primaryColor, fontWeight: 600 }}>{exp.company}</div>}
            {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.35rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
          </div>)}
        </section>}
        {hasEdu && <section style={{ marginBottom: '1.5rem' }}><MainLabel>Education</MainLabel>
          {education.map(edu => (edu.school || edu.degree) && <div key={edu.id} style={{ marginBottom: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '0.92rem' }}>{edu.degree}</strong>
              <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}</span>
            </div>
            {edu.school && <div style={{ fontSize: '0.83rem', color: '#4B5563' }}>{edu.school}</div>}
          </div>)}
        </section>}
        {hasProj && <section><MainLabel>Projects</MainLabel>
          {projects.map(pr => pr.name && <div key={pr.id} style={{ marginBottom: '0.75rem' }}>
            <strong style={{ fontSize: '0.88rem' }}>{pr.name}</strong>
            {pr.url && <span style={{ fontSize: '0.72rem', color: primaryColor, marginLeft: '0.5rem' }}>{pr.url}</span>}
            {pr.description && <p style={{ fontSize: '0.8rem', color: '#4B5563', marginTop: '0.2rem' }}>{pr.description}</p>}
          </div>)}
        </section>}
      </main>
      <aside style={{ background: primaryColor, color: 'white', padding: '2.5rem 1.25rem' }}>
        <SideLabel>Contact</SideLabel>
        {contact.map((c, i) => <div key={i} style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.82)', marginBottom: '0.5rem', wordBreak: 'break-all' }}>{c}</div>)}
        {skills.length > 0 && <><SideLabel>Skills</SideLabel>
          {skills.map((s, i) => <div key={i} style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.88)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.5)', flexShrink: 0 }} />{s}
          </div>)}
        </>}
        {hobbies.length > 0 && <><SideLabel>Interests</SideLabel>
          {hobbies.map((h, i) => <div key={i} style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)', marginBottom: '0.35rem' }}>{h}</div>)}
        </>}
      </aside>
    </div>
  );
});
