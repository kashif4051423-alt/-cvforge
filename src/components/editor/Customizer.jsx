import React, { memo } from 'react';
import { Check, Palette, Type } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { TEMPLATES, COLOR_THEMES, FONTS } from '../../data/templates';
import { getTemplateComponent } from '../templates/TemplateRegistry';

// Sample data for thumbnails
const THUMB_DATA = {
  personalInfo: { fullName: 'John Doe', jobTitle: 'Software Engineer', email: 'john@example.com', phone: '+1 555 0000', location: 'San Francisco', website: 'johndoe.dev', summary: 'Experienced developer.' },
  experience: [{ id: '1', company: 'Tech Corp', position: 'Senior Dev', startDate: '2020', endDate: 'Present', description: '- Led key projects\n- Improved performance' }],
  education: [{ id: '1', school: 'UC Berkeley', degree: 'B.Sc. CS', startDate: '2014', endDate: '2018', description: 'GPA 3.8' }],
  projects: [{ id: '1', name: 'Open Source', url: 'github.com', description: '2K stars' }],
  skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
  hobbies: ['Photography', 'Hiking'],
};

const TemplateThumbnail = memo(function TemplateThumbnail({ templateId, accent, isSelected }) {
  const TemplateComponent = getTemplateComponent(templateId);
  const isFullBleed = ['modern', 'executive', 'split', 'infographic', 'sidebar-right', 'modern-purple', 'modern-teal', 'modern-rose', 'executive-blue', 'executive-emerald', 'sidebar-purple', 'split-pink', 'infographic-cyan'].includes(templateId);

  return (
    <div style={{
      width: '100%', paddingBottom: '133%', position: 'relative',
      borderRadius: '6px', overflow: 'hidden',
      border: isSelected ? `2px solid ${accent}` : '2px solid #e5e7eb',
      boxShadow: isSelected ? `0 0 0 2px ${accent}30` : 'none',
      transition: 'border-color 0.15s',
    }}>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: 'white' }}>
        <div style={{
          width: '794px', minHeight: '1123px',
          transform: 'scale(0.095)', transformOrigin: 'top left',
          position: 'absolute', top: 0, left: 0, pointerEvents: 'none',
        }}>
          <div style={{ padding: isFullBleed ? 0 : '2.75rem 3rem', minHeight: '1123px', background: 'white' }}>
            <TemplateComponent data={THUMB_DATA} primaryColor={accent} accentColor={accent} lightColor={accent + '15'} fontFamily="'Inter', sans-serif" />
          </div>
        </div>
      </div>
    </div>
  );
});

function PanelSection({ title, children }) {
  return (
    <div className="mb-5">
      <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 px-1">{title}</p>
      {children}
    </div>
  );
}

export default function Customizer() {
  const { template, setTemplate, colorTheme, setColorTheme, font, setFont } = useResume();

  return (
    <div className="p-4">
      {/* Templates — scrollable grid */}
      <PanelSection title={`Template (${TEMPLATES.length})`}>
        <div className="grid grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
          {TEMPLATES.map(t => {
            const active = template === t.id;
            return (
              <button key={t.id} onClick={() => setTemplate(t.id)} className="group text-left focus:outline-none">
                <TemplateThumbnail templateId={t.id} accent={t.accent} isSelected={active} />
                <div className="mt-1.5 flex items-center justify-between px-0.5">
                  <span className={`text-[11px] font-semibold leading-tight ${active ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300'}`}>{t.name}</span>
                  {active && <Check size={11} className="text-blue-500 shrink-0" strokeWidth={3} />}
                </div>
              </button>
            );
          })}
        </div>
      </PanelSection>

      {/* Color Themes — 5 columns, 20 colors */}
      <PanelSection title="Color Theme">
        <div className="grid grid-cols-5 gap-1.5">
          {COLOR_THEMES.map(ct => {
            const active = colorTheme === ct.id;
            return (
              <button key={ct.id} onClick={() => setColorTheme(ct.id)} title={ct.name}
                className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-all duration-150 focus:outline-none ${active ? 'bg-slate-100 dark:bg-slate-800 scale-110' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
                <span className="w-7 h-7 rounded-full shadow-sm flex items-center justify-center" style={{ background: ct.primary }}>
                  {active && <Check size={12} className="text-white" strokeWidth={3} />}
                </span>
                <span className="text-[9px] font-medium text-slate-500 dark:text-slate-400 leading-none text-center truncate w-full">{ct.name}</span>
              </button>
            );
          })}
        </div>
      </PanelSection>

      {/* Font — 10 fonts with preview */}
      <PanelSection title="Font">
        <div className="space-y-1">
          {FONTS.map(f => {
            const active = font === f.id;
            return (
              <button key={f.id} onClick={() => setFont(f.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all duration-150 focus:outline-none ${active ? 'bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800' : 'hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent'}`}>
                <div>
                  <span className={`text-sm ${active ? 'text-blue-700 dark:text-blue-300 font-semibold' : 'text-slate-700 dark:text-slate-200'}`} style={{ fontFamily: f.family }}>{f.name}</span>
                  <p className="text-[10px] text-slate-400 mt-0.5" style={{ fontFamily: f.family }}>{f.preview || 'The quick brown fox'}</p>
                </div>
                {active && <Check size={14} className="text-blue-500 shrink-0" />}
              </button>
            );
          })}
        </div>
      </PanelSection>
    </div>
  );
}
