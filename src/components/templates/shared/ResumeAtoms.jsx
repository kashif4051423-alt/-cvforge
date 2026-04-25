/**
 * Shared atomic building blocks consumed by every template.
 * Each template imports what it needs and arranges them differently.
 */
import React from 'react';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

// ── Contact row ────────────────────────────────────────────────────────────
export function ContactItem({ icon: Icon, value }) {
  if (!value) return null;
  return (
    <span className="inline-flex items-center gap-1">
      <Icon size={11} className="shrink-0 opacity-70" />
      <span>{value}</span>
    </span>
  );
}

export function ContactRow({ info, className = '' }) {
  const items = [
    { icon: Mail,        value: info.email    },
    { icon: Phone,       value: info.phone    },
    { icon: MapPin,      value: info.location },
    { icon: ExternalLink,value: info.website  },
  ].filter(i => i.value);

  if (!items.length) return null;
  return (
    <div className={`flex flex-wrap gap-x-4 gap-y-1 ${className}`}>
      {items.map((item, i) => <ContactItem key={i} icon={item.icon} value={item.value} />)}
    </div>
  );
}

// ── Experience entry ───────────────────────────────────────────────────────
export function ExpEntry({ exp, titleClass = '', subtitleClass = '', dateClass = '', descClass = '' }) {
  if (!exp.company && !exp.position) return null;
  const dateStr = [exp.startDate, exp.endDate].filter(Boolean).join(' – ');
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 flex-wrap">
        <span className={titleClass}>{exp.position}</span>
        {dateStr && <span className={dateClass}>{dateStr}</span>}
      </div>
      {exp.company && <div className={subtitleClass}>{exp.company}</div>}
      {exp.description && <p className={descClass} style={{ whiteSpace: 'pre-line' }}>{exp.description}</p>}
    </div>
  );
}

// ── Education entry ────────────────────────────────────────────────────────
export function EduEntry({ edu, titleClass = '', subtitleClass = '', dateClass = '', descClass = '' }) {
  if (!edu.school && !edu.degree) return null;
  const dateStr = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 flex-wrap">
        <span className={titleClass}>{edu.degree}</span>
        {dateStr && <span className={dateClass}>{dateStr}</span>}
      </div>
      {edu.school && <div className={subtitleClass}>{edu.school}</div>}
      {edu.description && <p className={descClass}>{edu.description}</p>}
    </div>
  );
}

// ── Skill tag ──────────────────────────────────────────────────────────────
export function SkillTag({ skill, className = '' }) {
  return <span className={className}>{skill}</span>;
}

// ── Section wrapper ────────────────────────────────────────────────────────
export function Section({ title, titleClass = '', children, className = '' }) {
  return (
    <section className={className}>
      {title && <h2 className={titleClass}>{title}</h2>}
      {children}
    </section>
  );
}
