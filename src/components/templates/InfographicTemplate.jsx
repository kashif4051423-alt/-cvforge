import React, { memo } from 'react';
// INFOGRAPHIC: Visual data-driven, skill bars, icon-heavy
export default memo(function InfographicTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;
  const hasExp = experience.some(e => e.company || e.position);
  const hasEdu = education.some(e => e.school || e.degree);
  const contact = [p.email, p.phone, p.location, p.website].filter(Boolean);

  const skillLevels = [90, 85, 80, 75, 88, 70, 82, 78, 85, 72];

  return (
    <div style={{ fontFamily, color: '#111', display: 'grid', gridTemplateColumns: '240px 1fr', minHeight: '1123px' }}>
      {/* Left sidebar */}
      <aside style={{ background: `linear-gradient(180deg, ${primaryColor}, ${primaryColor}dd)`, color: 'white', padding: '2.5rem 1.5rem' }}>
        {/* Avatar placeholder */}
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: '3px solid rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 800, color: 'white', margin: '0 auto 1.25rem' }}>
          {(p.fullName || 'Y').charAt(0)}
        </div>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white', textAlign: 'center', marginBottom: '0.25rem', lineHeight: 1.2 }}>{p.fullName || 'Your Name'}</h1>
        {p.jobTitle && <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)', textAlign: 'center', marginBottom: '1.5rem' }}>{p.jobTitle}</div>}

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '1.25rem', marginBottom: '1.5rem' }}>
          {contact.map((c, i) => <div key={i} style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.8)', marginBottom: '0.5rem', wordBreak: 'break-all' }}>{c}</div>)}
        </div>

        {skills.length > 0 && <>
          <h3 style={{ fontSize: '0.62rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.5)', marginBottom: '0.85rem' }}>Skills</h3>
          {skills.slice(0, 8).map((s, i) => <div key={i} style={{ marginBottom: '0.65rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'rgba(255,255,255,0.9)', marginBottom: '0.25rem' }}>
              <span>{s}</span><span>{skillLevels[i % skillLevels.length]}%</span>
            </div>
            <div style={{ height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '9999px' }}>
              <div style={{ height: '100%', width: `${skillLevels[i % skillLevels.length]}%`, background: 'white', borderRadius: '9999px' }} />
            </div>
          </div>)}
        </>}

        {hobbies.length > 0 && <>
          <h3 style={{ fontSize: '0.62rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.5)', marginBottom: '0.75rem', marginTop: '1.25rem' }}>Interests</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {hobbies.map((h, i) => <span key={i} style={{ fontSize: '0.7rem', padding: '0.2rem 0.55rem', borderRadius: '9999px', background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)' }}>{h}</span>)}
          </div>
        </>}
      </aside>

      {/* Main */}
      <main style={{ background: 'white', padding: '2.5rem 2rem' }}>
        {p.summary && <section style={{ marginBottom: '1.5rem', padding: '1rem', background: primaryColor + '08', borderRadius: '10px', borderLeft: `4px solid ${primaryColor}` }}>
          <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.75 }}>{p.summary}</p>
        </section>}

        {hasExp && <section style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: primaryColor, borderBottom: `2px solid ${primaryColor}`, paddingBottom: '0.35rem', marginBottom: '1rem' }}>Experience</h2>
          {experience.map(exp => (exp.company || exp.position) && <div key={exp.id} style={{ marginBottom: '1.1rem', display: 'flex', gap: '0.85rem' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: primaryColor, flexShrink: 0, marginTop: '4px' }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.92rem' }}>{exp.position}</strong>
                <span style={{ fontSize: '0.72rem', color: '#6B7280' }}>{[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}</span>
              </div>
              {exp.company && <div style={{ fontSize: '0.83rem', color: primaryColor, fontWeight: 600 }}>{exp.company}</div>}
              {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.35rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
            </div>
          </div>)}
        </section>}

        {hasEdu && <section>
          <h2 style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: primaryColor, borderBottom: `2px solid ${primaryColor}`, paddingBottom: '0.35rem', marginBottom: '1rem' }}>Education</h2>
          {education.map(edu => (edu.school || edu.degree) && <div key={edu.id} style={{ marginBottom: '0.85rem', display: 'flex', gap: '0.85rem' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: primaryColor, flexShrink: 0, marginTop: '4px' }} />
            <div>
              <strong style={{ fontSize: '0.92rem' }}>{edu.degree}</strong>
              {edu.school && <div style={{ fontSize: '0.83rem', color: '#4B5563' }}>{edu.school}</div>}
              <div style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>{[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}</div>
            </div>
          </div>)}
        </section>}
      </main>
    </div>
  );
});
