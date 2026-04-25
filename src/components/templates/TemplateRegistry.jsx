/**
 * TEMPLATE REGISTRY — 20 unique base layouts
 * Variations share the same component but render with different accent colors.
 */
import ClassicTemplate      from './ClassicTemplate';
import ModernTemplate       from './ModernTemplate';
import MinimalistTemplate   from './MinimalistTemplate';
import CreativeTemplate     from './CreativeTemplate';
import ProfessionalTemplate from './ProfessionalTemplate';
import ExecutiveTemplate    from './ExecutiveTemplate';
import ElegantTemplate      from './ElegantTemplate';
import BoldTemplate         from './BoldTemplate';
import CompactTemplate      from './CompactTemplate';
import SidebarRightTemplate from './SidebarRightTemplate';
import TimelineTemplate     from './TimelineTemplate';
import BoxedTemplate        from './BoxedTemplate';
import SplitTemplate        from './SplitTemplate';
import AcademicTemplate     from './AcademicTemplate';
import TechTemplate         from './TechTemplate';
import StartupTemplate      from './StartupTemplate';
import InfographicTemplate  from './InfographicTemplate';

export const TEMPLATE_REGISTRY = {
  // Core 5
  classic:          ClassicTemplate,
  modern:           ModernTemplate,
  minimalist:       MinimalistTemplate,
  creative:         CreativeTemplate,
  professional:     ProfessionalTemplate,
  // New 12
  executive:        ExecutiveTemplate,
  elegant:          ElegantTemplate,
  bold:             BoldTemplate,
  compact:          CompactTemplate,
  'sidebar-right':  SidebarRightTemplate,
  timeline:         TimelineTemplate,
  boxed:            BoxedTemplate,
  split:            SplitTemplate,
  academic:         AcademicTemplate,
  tech:             TechTemplate,
  startup:          StartupTemplate,
  infographic:      InfographicTemplate,
  // Variations — same component, different accent (handled by color prop)
  'classic-blue':       ClassicTemplate,
  'classic-green':      ClassicTemplate,
  'classic-emerald':    ClassicTemplate,
  'modern-purple':      ModernTemplate,
  'modern-teal':        ModernTemplate,
  'modern-rose':        ModernTemplate,
  'minimalist-rose':    MinimalistTemplate,
  'minimalist-amber':   MinimalistTemplate,
  'creative-orange':    CreativeTemplate,
  'creative-cyan':      CreativeTemplate,
  'professional-navy':  ProfessionalTemplate,
  'professional-slate': ProfessionalTemplate,
  'executive-blue':     ExecutiveTemplate,
  'executive-emerald':  ExecutiveTemplate,
  'elegant-violet':     ElegantTemplate,
  'elegant-rose':       ElegantTemplate,
  'bold-blue':          BoldTemplate,
  'bold-purple':        BoldTemplate,
  'compact-blue':       CompactTemplate,
  'compact-teal':       CompactTemplate,
  'sidebar-purple':     SidebarRightTemplate,
  'timeline-blue':      TimelineTemplate,
  'boxed-orange':       BoxedTemplate,
  'split-pink':         SplitTemplate,
  'academic-blue':      AcademicTemplate,
  'tech-green':         TechTemplate,
  'startup-orange':     StartupTemplate,
  'infographic-cyan':   InfographicTemplate,
  'designer-purple':    CreativeTemplate,
  'minimal-pro':        MinimalistTemplate,
  'minimal-pro-blue':   MinimalistTemplate,
  'corporate':          ProfessionalTemplate,
  'corporate-gray':     ProfessionalTemplate,
};

export function getTemplateComponent(templateId) {
  return TEMPLATE_REGISTRY[templateId] || TEMPLATE_REGISTRY.classic;
}
