import React, { memo } from 'react';
import { ExternalLink } from 'lucide-react';

const MinimalistTemplate = memo(function MinimalistTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;

  const name  = p.fullName || 'Your Name';
  const title = p.jobTitle || '';

  const hasExp      = experience.some(e => e.company || e.position);
  const hasEdu      = education.some(e => e.school || e.degree);
  const hasProjects = projects.length > 0 && projects.some(pr => pr.name);
  const hasSkills   = skills.length > 0;
  const hasHobbies  = hobbies.length > 0;

  const contactParts = [p.email, p.phone, p.location, p.website].filter(Boolean);

  const Divider = () => <div style={{ height: '1px', background: '#E5E7EB', margin: '1.25rem 0' }} />;

  const Label = ({ children }) => (
    <p style={{
      fontSize: '0.62rem', fontWeight: 700, textTransform: 'uppercase',
      letterSpacing: '0.2em', color: '#9CA3AF', marginBottom: '1rem',
    }}>{children}</p>
  );

  return (
    <div style={{ fontFamily, color: '#1a1a1a', lineHeight: 1.6, maxWidth: '660px', margin: '0 auto' }}>

      {/* Header */}
      <header style={{ textAlign: 'center', paddingBottom: '1.25rem', marginBottom: '0.25rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 300, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#111', marginBottom: '0.35rem' }}>
          {name}
        </h1>
        {title && (
          <div style={{ fontSize: '0.82rem', fontWeight: 500, color: primaryColor, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            {title}
          </div>
        )}
        {contactParts.length > 0 && (
          <div style={{ fontSize: '0.73rem', color: '#9CA3AF', letterSpacing: '0.03em' }}>
            {contactParts.join('  ·  ')}
          </div>
        )}
      </header>

      {p.summary && (<><Divider /><section><p style={{ fontSize: '0.875rem', color: '#4B5563', lineHeight: 1.8, textAlign: 'center', fontStyle: 'italic' }}>{p.summary}</p></section></>)}

      {hasExp && (
        <><Divider />
        <section>
          <Label>Experience</Label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {experience.map(exp => (exp.company || exp.position) && (
              <div key={exp.id} style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '0 1.25rem' }}>
                <div style={{ paddingTop: '0.1rem' }}>
                  <span style={{ fontSize: '0.7rem', color: '#9CA3AF', lineHeight: 1.5, display: 'block' }}>
                    {[exp.startDate, exp.endDate].filter(Boolean).join('\n–\n')}
                  </span>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#111' }}>{exp.position}</div>
                  {exp.company && <div style={{ fontSize: '0.8rem', color: primaryColor, fontWeight: 500, marginTop: '0.1rem' }}>{exp.company}</div>}
                  {exp.description && <p style={{ fontSize: '0.78rem', color: '#6B7280', marginTop: '0.35rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
                </div>
              </div>
            ))}
          </div>
        </section></>
      )}

      {hasEdu && (
        <><Divider />
        <section>
          <Label>Education</Label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {education.map(edu => (edu.school || edu.degree) && (
              <div key={edu.id} style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '0 1.25rem' }}>
                <span style={{ fontSize: '0.7rem', color: '#9CA3AF', paddingTop: '0.1rem' }}>
                  {[edu.startDate, edu.endDate].filter(Boolean).join('\n–\n')}
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#111' }}>{edu.degree}</div>
                  {edu.school && <div style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: '0.1rem' }}>{edu.school}</div>}
                  {edu.description && <p style={{ fontSize: '0.78rem', color: '#9CA3AF', marginTop: '0.25rem' }}>{edu.description}</p>}
                </div>
              </div>
            ))}
          </div>
        </section></>
      )}

      {hasProjects && (
        <><Divider />
        <section>
          <Label>Projects</Label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {projects.map(pr => pr.name && (
              <div key={pr.id}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#111' }}>{pr.name}</span>
                  {pr.url && (
                    <span style={{ fontSize: '0.72rem', color: primaryColor, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                      <ExternalLink size={9} />{pr.url}
                    </span>
                  )}
                </div>
                {pr.description && <p style={{ fontSize: '0.78rem', color: '#6B7280', marginTop: '0.25rem', lineHeight: 1.6 }}>{pr.description}</p>}
              </div>
            ))}
          </div>
        </section></>
      )}

      {hasSkills && (
        <><Divider />
        <section>
          <Label>Skills</Label>
          <p style={{ fontSize: '0.83rem', color: '#4B5563', lineHeight: 1.9 }}>{skills.join('  ·  ')}</p>
        </section></>
      )}

      {hasHobbies && (
        <><Divider />
        <section>
          <Label>Interests</Label>
          <p style={{ fontSize: '0.83rem', color: '#9CA3AF' }}>{hobbies.join('  ·  ')}</p>
        </section></>
      )}
    </div>
  );
});

export default MinimalistTemplate;
