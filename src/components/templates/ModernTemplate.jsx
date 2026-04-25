import React, { memo } from 'react';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

const ModernTemplate = memo(function ModernTemplate({ data, primaryColor, fontFamily }) {
  const { personalInfo: p, experience = [], education = [], projects = [], skills = [], hobbies = [] } = data;

  const name  = p.fullName || 'Your Name';
  const title = p.jobTitle || '';

  const hasExp      = experience.some(e => e.company || e.position);
  const hasEdu      = education.some(e => e.school || e.degree);
  const hasProjects = projects.length > 0 && projects.some(pr => pr.name);
  const hasSkills   = skills.length > 0;
  const hasHobbies  = hobbies.length > 0;

  const contactItems = [
    { Icon: Mail,         val: p.email    },
    { Icon: Phone,        val: p.phone    },
    { Icon: MapPin,       val: p.location },
    { Icon: ExternalLink, val: p.website  },
  ].filter(c => c.val);

  const SideLabel = ({ children }) => (
    <h2 style={{
      fontSize: '0.6rem', fontWeight: 700, textTransform: 'uppercase',
      letterSpacing: '0.16em', color: 'rgba(255,255,255,0.45)',
      borderBottom: '1px solid rgba(255,255,255,0.12)',
      paddingBottom: '0.35rem', marginBottom: '0.65rem', marginTop: '1.25rem',
    }}>{children}</h2>
  );

  const MainLabel = ({ children }) => (
    <div style={{ marginBottom: '0.85rem' }}>
      <h2 style={{
        fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase',
        letterSpacing: '0.12em', color: primaryColor, marginBottom: '0.3rem',
      }}>{children}</h2>
      <div style={{ height: '2px', background: primaryColor, opacity: 0.2, borderRadius: 1 }} />
    </div>
  );

  return (
    <div style={{ fontFamily, display: 'grid', gridTemplateColumns: '210px 1fr', minHeight: '1123px', color: '#1a1a1a' }}>

      {/* ── Sidebar ─────────────────────────────────────────────────── */}
      <aside style={{ background: primaryColor, color: 'white', padding: '2.25rem 1.4rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, lineHeight: 1.2, color: 'white', marginBottom: '0.35rem' }}>{name}</h1>
          {title && <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.65)', fontWeight: 400, letterSpacing: '0.03em' }}>{title}</div>}
        </div>

        {contactItems.length > 0 && (
          <>
            <SideLabel>Contact</SideLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {contactItems.map(({ Icon, val }, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.75rem', color: 'rgba(255,255,255,0.82)' }}>
                  <Icon size={11} style={{ opacity: 0.65, marginTop: '0.15rem', flexShrink: 0 }} />
                  <span style={{ wordBreak: 'break-all', lineHeight: 1.4 }}>{val}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {hasSkills && (
          <>
            <SideLabel>Skills</SideLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {skills.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'rgba(255,255,255,0.55)', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.88)' }}>{s}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {hasHobbies && (
          <>
            <SideLabel>Interests</SideLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {hobbies.map((h, i) => (
                <span key={i} style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>{h}</span>
              ))}
            </div>
          </>
        )}
      </aside>

      {/* ── Main ────────────────────────────────────────────────────── */}
      <main style={{ background: 'white', padding: '2.25rem 1.75rem' }}>

        {p.summary && (
          <section style={{ marginBottom: '1.25rem' }}>
            <MainLabel>Profile</MainLabel>
            <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.75 }}>{p.summary}</p>
          </section>
        )}

        {hasExp && (
          <section style={{ marginBottom: '1.25rem' }}>
            <MainLabel>Experience</MainLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {experience.map(exp => (exp.company || exp.position) && (
                <div key={exp.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.25rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111' }}>{exp.position}</span>
                    <span style={{
                      fontSize: '0.7rem', background: primaryColor + '14', color: primaryColor,
                      padding: '0.12rem 0.5rem', borderRadius: '4px', fontWeight: 600, whiteSpace: 'nowrap',
                    }}>
                      {[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}
                    </span>
                  </div>
                  {exp.company && <div style={{ fontSize: '0.83rem', fontWeight: 600, color: primaryColor, marginTop: '0.12rem' }}>{exp.company}</div>}
                  {exp.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.4rem', whiteSpace: 'pre-line', lineHeight: 1.65 }}>{exp.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {hasEdu && (
          <section style={{ marginBottom: '1.25rem' }}>
            <MainLabel>Education</MainLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {education.map(edu => (edu.school || edu.degree) && (
                <div key={edu.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.25rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111' }}>{edu.degree}</span>
                    <span style={{ fontSize: '0.75rem', color: '#6B7280', fontStyle: 'italic' }}>
                      {[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}
                    </span>
                  </div>
                  {edu.school && <div style={{ fontSize: '0.83rem', color: primaryColor, fontWeight: 600, marginTop: '0.1rem' }}>{edu.school}</div>}
                  {edu.description && <p style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: '0.25rem' }}>{edu.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {hasProjects && (
          <section>
            <MainLabel>Projects</MainLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {projects.map(pr => pr.name && (
                <div key={pr.id}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.92rem', color: '#111' }}>{pr.name}</span>
                    {pr.url && <span style={{ fontSize: '0.73rem', color: primaryColor }}>{pr.url}</span>}
                  </div>
                  {pr.description && <p style={{ fontSize: '0.82rem', color: '#4B5563', marginTop: '0.25rem', lineHeight: 1.6 }}>{pr.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
});

export default ModernTemplate;
