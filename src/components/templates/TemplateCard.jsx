import React, { memo } from 'react';
import { Check } from 'lucide-react';
import { getTemplateComponent } from './TemplateRegistry';
import { COLOR_THEMES } from '../../data/templates';

// Mini sample data for template preview cards
const PREVIEW_DATA = {
  personalInfo: {
    fullName: 'John Doe',
    jobTitle: 'Software Engineer',
    email: 'john@example.com',
    phone: '+1 555 000 0000',
    location: 'San Francisco, CA',
    website: 'johndoe.dev',
    summary: 'Experienced developer passionate about building scalable web applications with modern technologies.',
  },
  experience: [
    {
      id: '1',
      company: 'Tech Corp',
      position: 'Senior Developer',
      startDate: '2020-01',
      endDate: 'Present',
      description: '- Led development of core platform features\n- Improved performance by 40%\n- Mentored junior developers',
    },
    {
      id: '2',
      company: 'Startup Inc',
      position: 'Developer',
      startDate: '2018-06',
      endDate: '2019-12',
      description: '- Built responsive web applications\n- Collaborated with design team',
    },
  ],
  education: [
    {
      id: '1',
      school: 'University of California',
      degree: 'B.Sc. Computer Science',
      startDate: '2014-08',
      endDate: '2018-05',
      description: 'GPA: 3.8/4.0 · Dean\'s List',
    },
  ],
  projects: [
    {
      id: '1',
      name: 'Open Source Project',
      url: 'github.com/johndoe/project',
      description: 'Popular open-source tool with 2K+ stars',
    },
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
  hobbies: ['Photography', 'Hiking', 'Reading'],
};

// Render actual template at scale
const TemplatePreview = memo(function TemplatePreview({ templateId, primaryColor }) {
  const TemplateComponent = getTemplateComponent(templateId);
  const isFullBleed = templateId === 'modern' || templateId === 'creative';

  return (
    <div style={{
      width: '794px',
      minHeight: '1123px',
      transform: 'scale(0.24)',
      transformOrigin: 'top left',
      position: 'absolute',
      top: 0,
      left: 0,
      pointerEvents: 'none',
      background: 'white',
    }}>
      <div style={{ padding: isFullBleed ? 0 : '2.75rem 3rem', minHeight: '1123px' }}>
        <TemplateComponent
          data={PREVIEW_DATA}
          primaryColor={primaryColor}
          accentColor={primaryColor}
          lightColor={primaryColor + '15'}
          fontFamily="'Inter', sans-serif"
        />
      </div>
    </div>
  );
});

export default function TemplateCard({ template, isSelected, onSelect, onStart }) {
  const previewColor = template.accent;

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 transition-all duration-200 hover:shadow-xl">
      
      {/* Preview image area */}
      <div className="relative bg-slate-50 dark:bg-slate-800 overflow-hidden cursor-pointer" 
        style={{ height: '270px' }}
        onClick={() => onSelect(template.id)}>
        
        <div className="absolute inset-0 overflow-hidden">
          <TemplatePreview templateId={template.id} primaryColor={previewColor} />
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

        {/* Format badges */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-white/95 text-slate-700 shadow-sm backdrop-blur-sm">PDF</span>
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-white/95 text-slate-700 shadow-sm backdrop-blur-sm">DOCX</span>
        </div>

        {/* Selected checkmark */}
        {isSelected && (
          <div className="absolute top-3 left-3 w-7 h-7 rounded-full flex items-center justify-center shadow-lg z-10 animate-in zoom-in duration-200"
            style={{ background: previewColor }}>
            <Check size={15} className="text-white" strokeWidth={3} />
          </div>
        )}
      </div>

      {/* Card content */}
      <div className="p-5">
        {/* Title + tags */}
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{template.name}</h3>
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {template.tags.slice(0, 2).map(tag => (
              <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                {tag === 'ATS' && <Check size={9} className="text-green-500" />}
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
          {template.description}
        </p>

        {/* Color theme dots */}
        <div className="flex items-center gap-1.5 mb-4">
          {COLOR_THEMES.slice(0, 8).map(ct => (
            <button
              key={ct.id}
              className="w-5 h-5 rounded-full border-2 border-white dark:border-slate-800 shadow-sm hover:scale-110 transition-transform focus:outline-none"
              style={{ background: ct.primary }}
              title={ct.name}
            />
          ))}
        </div>

        {/* CTA button */}
        <button
          onClick={() => onStart(template.id)}
          className="w-full py-3 rounded-xl text-white font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98] focus:outline-none"
          style={{ background: 'linear-gradient(135deg, #2563EB, #1E3A8A)' }}
        >
          Start with this template
        </button>
      </div>
    </div>
  );
}
