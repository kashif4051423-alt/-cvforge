/**
 * Preview.jsx
 * Renders the active resume template by looking it up in the TEMPLATE_REGISTRY.
 * Switching `template` in ResumeContext instantly swaps the component rendered here.
 */
import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { FONTS, COLOR_THEMES } from '../../data/templates';
import { getTemplateComponent } from '../templates/TemplateRegistry';

// Paper wrapper — A4 proportions, white background, print-safe
function ResumePaper({ children, forwardRef }) {
  return (
    <div
      ref={forwardRef}
      style={{
        background: 'white',
        width: '100%',
        maxWidth: '794px',
        minHeight: '1123px',
        margin: '0 auto',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,.07), 0 20px 40px -8px rgba(0,0,0,.12)',
        borderRadius: '3px',
        overflow: 'hidden',
        position: 'relative',
        // Padding is handled per-template (Modern needs 0 padding for sidebar)
      }}
    >
      {children}
    </div>
  );
}

// Templates that manage their own outer padding (no wrapper padding needed)
const FULL_BLEED_TEMPLATES = new Set(['modern', 'creative']);

export default function Preview({ previewRef }) {
  const { resumeData, template, colorTheme, font } = useResume();

  const TemplateComponent = getTemplateComponent(template);
  const fontFamily = FONTS.find(f => f.id === font)?.family || FONTS[0].family;
  const themeObj   = COLOR_THEMES.find(c => c.id === colorTheme) || COLOR_THEMES[0];
  const primaryColor = themeObj.primary;

  const isFullBleed = FULL_BLEED_TEMPLATES.has(template);

  return (
    <div className="resume-preview-wrapper">
      <ResumePaper forwardRef={previewRef}>
        <div
          style={{
            padding: isFullBleed ? '0' : '2.75rem 3rem',
            minHeight: '1123px',
            transition: 'padding 0.2s ease',
          }}
        >
          <TemplateComponent
            data={resumeData}
            primaryColor={primaryColor}
            accentColor={themeObj.accent}
            lightColor={themeObj.light}
            fontFamily={fontFamily}
          />
        </div>
      </ResumePaper>
    </div>
  );
}
