import React, { memo } from 'react';
// TIMELINE: Vertical timeline with circular icons, year markers
export default memo(function TimelineTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);

  const TimelineEntry = ({ children, isLast }) => (
    <div style={{ display: 'flex', gap: '1.25rem', position: 'relative' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '40px', flexShrink: 0 }}>
        <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: 'white', border: `3px solid ${primaryColor}`, flexShrink: 0, marginTop: '2px' }} />
        {!isLast && <div style={{ width: '2px', flex: 1, background: primaryColor + '30', marginTop: '4px' }} />}
      </div>
      <div style={{ flex: 1, paddingBottom: isLast ? 0 : '1.5rem' }}>{children}</div>
    </div>
  );

  return (
    <div style={{ fontFamily, color: '#111' }}>
      <header style={{ textAlign: 'center', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: `2px solid ${primaryColor}` }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.3rem' }}>{p.fullName || 'Your Name'}</h1>
        {p.jobTitle && <div style={{ fontSize: '1rem', color: primaryColor, fontWeight: 600, marginBottom: '0.75rem' }}>{p.jobTitle}</div>}
        <div style={{ fontSize: '0.78rem', color: '#6B7280' }}>{contact.join(' • ')}</div>
      </header>
      {p.summary && <section style={{ marginBottom: '2rem', padding: '1.25rem', background: primaryColor + '08', borderLeft: `4px solid ${primaryColor}`, borderRadius: '4px' }}>
        <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.75 }}>{p.summary}</p>
      </section>}
      {hasExp && <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: primaryColor, marginBottom: '1.25rem' }}>Career Timeline</h2>
        {experience.map((exp, idx) => (exp.company || exp.position) && (
          <TimelineEntry key={exp.id} isLast={idx === experience.length - 1}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
              <strong style={{ fontSize: '0.95rem' }}>{exp.position}</strong>
              <span style={{ fontSize: '0.72rem', background: primaryColor, color: 'white', padding: '0.15rem 0.6rem', borderRadius: '9999px', fontWeight: 600 }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
            </div>
            {exp.company && <div style={{ fontSize: '0.85rem', color: primaryColor, fontWeight: 600, marginBottom: '0.4rem' }}>{exp.company}</div>}
            {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
          </TimelineEntry>
        ))}
      </section>}
      {hasEdu && <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: primaryColor, marginBottom: '1.25rem' }}>Education</h2>
        {education.map((edu, idx) => (edu.school || edu.degree) && (
          <TimelineEntry key={edu.id} isLast={idx === education.length - 1}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '0.92rem' }}>{edu.degree}</strong>
              <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}</span>
            </div>
            {edu.school && <div style={{ fontSize: '0.83rem', color: '#4B5563' }}>{edu.school}</div>}
          </TimelineEntry>
        ))}
      </section>}
      {skills.length > 0 && <section>
        <h2 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: primaryColor, marginBottom: '0.75rem' }}>Skills</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {skills.map((s, i) => <span key={i} style={{ fontSize: '0.78rem', padding: '0.25rem 0.75rem', borderRadius: '6px', background: primaryColor + '15', color: primaryColor, fontWeight: 600 }}>{s}</span>)}
        </div>
      </section>}
    </div>
  );
});
