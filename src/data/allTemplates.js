/**
 * 50 TEMPLATE DEFINITIONS
 * Strategy: 20 base templates × color/layout variations = 50 unique entries
 */

// Base template definitions with unique layouts
const BASE_TEMPLATES = [
  { id: 'classic',        name: 'Classic',        category: 'Simple',       desc: 'Clean traditional layout',                  accent: '#2563EB', tags: ['Simple', 'ATS'] },
  { id: 'modern',         name: 'Modern',         category: 'Two-column',   desc: 'Two-column with colored sidebar',           accent: '#1E293B', tags: ['Modern', 'Two-column'] },
  { id: 'minimalist',     name: 'Minimalist',     category: 'Simple',       desc: 'Elegant whitespace design',                 accent: '#374151', tags: ['Simple', 'ATS'] },
  { id: 'creative',       name: 'Creative',       category: 'Modern',       desc: 'Timeline with bold header',                 accent: '#7C3AED', tags: ['Modern', 'Creative'] },
  { id: 'professional',   name: 'Professional',   category: 'Professional', desc: 'Corporate structured layout',               accent: '#1E3A5F', tags: ['Professional', 'ATS'] },
  { id: 'executive',      name: 'Executive',      category: 'Professional', desc: 'Dark banner with numbered sections',        accent: '#0F172A', tags: ['Professional', 'Two-column'] },
  { id: 'elegant',        name: 'Elegant',        category: 'Professional', desc: 'Left accent bar, refined spacing',          accent: '#6366F1', tags: ['Professional', 'Simple'] },
  { id: 'bold',           name: 'Bold',           category: 'Modern',       desc: 'Full-width colored header',                 accent: '#DC2626', tags: ['Modern', 'Creative'] },
  { id: 'compact',        name: 'Compact',        category: 'Simple',       desc: 'Dense single-column, ATS-optimized',        accent: '#059669', tags: ['Simple', 'ATS'] },
  { id: 'sidebar-right',  name: 'Sidebar Right',  category: 'Two-column',   desc: 'Main left, skills sidebar right',           accent: '#0891B2', tags: ['Two-column', 'Modern'] },
  { id: 'timeline',       name: 'Timeline',       category: 'Modern',       desc: 'Vertical timeline with icons',              accent: '#8B5CF6', tags: ['Modern', 'Creative'] },
  { id: 'boxed',          name: 'Boxed',          category: 'Modern',       desc: 'Card-based sections with shadows',          accent: '#F59E0B', tags: ['Modern'] },
  { id: 'split',          name: 'Split',          category: 'Two-column',   desc: '50/50 split with divider',                  accent: '#EC4899', tags: ['Two-column'] },
  { id: 'academic',       name: 'Academic',       category: 'Professional', desc: 'Research-focused, publication-ready',       accent: '#1E40AF', tags: ['Professional', 'ATS'] },
  { id: 'tech',           name: 'Tech',           category: 'Modern',       desc: 'Developer-focused with code blocks',        accent: '#10B981', tags: ['Modern', 'ATS'] },
  { id: 'startup',        name: 'Startup',        category: 'Modern',       desc: 'Casual, modern, startup-friendly',          accent: '#F97316', tags: ['Modern', 'Creative'] },
  { id: 'corporate',      name: 'Corporate',      category: 'Professional', desc: 'Traditional corporate style',               accent: '#475569', tags: ['Professional', 'ATS'] },
  { id: 'designer',       name: 'Designer',       category: 'Creative',     desc: 'Portfolio-style with visual flair',         accent: '#A855F7', tags: ['Creative', 'Modern'] },
  { id: 'minimal-pro',    name: 'Minimal Pro',    category: 'Simple',       desc: 'Ultra-clean, maximum whitespace',           accent: '#64748B', tags: ['Simple', 'ATS'] },
  { id: 'infographic',    name: 'Infographic',    category: 'Creative',     desc: 'Visual data-driven design',                 accent: '#14B8A6', tags: ['Creative', 'Modern'] },
];

// Generate 50 templates by creating variations
export const TEMPLATES = [
  ...BASE_TEMPLATES,
  // Variations with different accents
  { ...BASE_TEMPLATES[0],  id: 'classic-blue',      name: 'Classic Blue',      accent: '#3B82F6' },
  { ...BASE_TEMPLATES[0],  id: 'classic-green',     name: 'Classic Green',     accent: '#10B981' },
  { ...BASE_TEMPLATES[1],  id: 'modern-purple',     name: 'Modern Purple',     accent: '#8B5CF6' },
  { ...BASE_TEMPLATES[1],  id: 'modern-teal',       name: 'Modern Teal',       accent: '#14B8A6' },
  { ...BASE_TEMPLATES[2],  id: 'minimalist-rose',   name: 'Minimalist Rose',   accent: '#F43F5E' },
  { ...BASE_TEMPLATES[3],  id: 'creative-orange',   name: 'Creative Orange',   accent: '#F97316' },
  { ...BASE_TEMPLATES[4],  id: 'professional-navy', name: 'Professional Navy', accent: '#1E3A8A' },
  { ...BASE_TEMPLATES[5],  id: 'executive-blue',    name: 'Executive Blue',    accent: '#2563EB' },
  { ...BASE_TEMPLATES[6],  id: 'elegant-violet',    name: 'Elegant Violet',    accent: '#7C3AED' },
  { ...BASE_TEMPLATES[7],  id: 'bold-blue',         name: 'Bold Blue',         accent: '#2563EB' },
  { ...BASE_TEMPLATES[8],  id: 'compact-blue',      name: 'Compact Blue',      accent: '#2563EB' },
  { ...BASE_TEMPLATES[9],  id: 'sidebar-purple',    name: 'Sidebar Purple',    accent: '#8B5CF6' },
  { ...BASE_TEMPLATES[10], id: 'timeline-blue',     name: 'Timeline Blue',     accent: '#2563EB' },
  { ...BASE_TEMPLATES[11], id: 'boxed-orange',      name: 'Boxed Orange',      accent: '#F97316' },
  { ...BASE_TEMPLATES[12], id: 'split-pink',        name: 'Split Pink',        accent: '#EC4899' },
  { ...BASE_TEMPLATES[13], id: 'academic-blue',     name: 'Academic Blue',     accent: '#2563EB' },
  { ...BASE_TEMPLATES[14], id: 'tech-green',        name: 'Tech Green',        accent: '#10B981' },
  { ...BASE_TEMPLATES[15], id: 'startup-orange',    name: 'Startup Orange',    accent: '#F97316' },
  { ...BASE_TEMPLATES[16], id: 'corporate-gray',    name: 'Corporate Gray',    accent: '#64748B' },
  { ...BASE_TEMPLATES[17], id: 'designer-purple',   name: 'Designer Purple',   accent: '#A855F7' },
  { ...BASE_TEMPLATES[18], id: 'minimal-pro-blue',  name: 'Minimal Pro Blue',  accent: '#2563EB' },
  { ...BASE_TEMPLATES[19], id: 'infographic-cyan',  name: 'Infographic Cyan',  accent: '#06B6D4' },
  // More variations
  { ...BASE_TEMPLATES[0],  id: 'classic-emerald',   name: 'Classic Emerald',   accent: '#059669' },
  { ...BASE_TEMPLATES[1],  id: 'modern-rose',       name: 'Modern Rose',       accent: '#E11D48' },
  { ...BASE_TEMPLATES[2],  id: 'minimalist-amber',  name: 'Minimalist Amber',  accent: '#D97706' },
  { ...BASE_TEMPLATES[3],  id: 'creative-cyan',     name: 'Creative Cyan',     accent: '#0891B2' },
  { ...BASE_TEMPLATES[4],  id: 'professional-slate',name: 'Professional Slate',accent: '#334155' },
  { ...BASE_TEMPLATES[5],  id: 'executive-emerald', name: 'Executive Emerald', accent: '#059669' },
  { ...BASE_TEMPLATES[6],  id: 'elegant-rose',      name: 'Elegant Rose',      accent: '#E11D48' },
  { ...BASE_TEMPLATES[7],  id: 'bold-purple',       name: 'Bold Purple',       accent: '#7C3AED' },
  { ...BASE_TEMPLATES[8],  id: 'compact-teal',      name: 'Compact Teal',      accent: '#14B8A6' },
];

export const CATEGORIES = ['All', 'Simple', 'Professional', 'Modern', 'ATS', 'Two-column', 'Creative'];

export const COLOR_THEMES = [
  // Blues
  { id: 'indigo',      name: 'Indigo',      primary: '#4F46E5', accent: '#6366F1', light: '#EEF2FF' },
  { id: 'blue',        name: 'Ocean',       primary: '#2563EB', accent: '#3B82F6', light: '#EFF6FF' },
  { id: 'navy',        name: 'Navy',        primary: '#1E3A8A', accent: '#2563EB', light: '#EFF6FF' },
  { id: 'sky',         name: 'Sky',         primary: '#0284C7', accent: '#38BDF8', light: '#F0F9FF' },
  // Greens
  { id: 'emerald',     name: 'Emerald',     primary: '#059669', accent: '#10B981', light: '#ECFDF5' },
  { id: 'teal',        name: 'Teal',        primary: '#0D9488', accent: '#14B8A6', light: '#F0FDFA' },
  { id: 'green',       name: 'Forest',      primary: '#16A34A', accent: '#22C55E', light: '#F0FDF4' },
  // Reds & Pinks
  { id: 'rose',        name: 'Rose',        primary: '#E11D48', accent: '#F43F5E', light: '#FFF1F2' },
  { id: 'crimson',     name: 'Crimson',     primary: '#DC2626', accent: '#EF4444', light: '#FEF2F2' },
  { id: 'pink',        name: 'Pink',        primary: '#DB2777', accent: '#EC4899', light: '#FDF2F8' },
  // Purples
  { id: 'violet',      name: 'Violet',      primary: '#7C3AED', accent: '#8B5CF6', light: '#F5F3FF' },
  { id: 'purple',      name: 'Purple',      primary: '#9333EA', accent: '#A855F7', light: '#FAF5FF' },
  { id: 'fuchsia',     name: 'Fuchsia',     primary: '#C026D3', accent: '#D946EF', light: '#FDF4FF' },
  // Warm
  { id: 'amber',       name: 'Amber',       primary: '#D97706', accent: '#F59E0B', light: '#FFFBEB' },
  { id: 'orange',      name: 'Orange',      primary: '#EA580C', accent: '#F97316', light: '#FFF7ED' },
  { id: 'yellow',      name: 'Gold',        primary: '#CA8A04', accent: '#EAB308', light: '#FEFCE8' },
  // Neutrals
  { id: 'cyan',        name: 'Cyan',        primary: '#0891B2', accent: '#06B6D4', light: '#ECFEFF' },
  { id: 'slate',       name: 'Slate',       primary: '#334155', accent: '#475569', light: '#F8FAFC' },
  { id: 'charcoal',    name: 'Charcoal',    primary: '#1F2937', accent: '#374151', light: '#F9FAFB' },
  { id: 'brown',       name: 'Mocha',       primary: '#92400E', accent: '#B45309', light: '#FFFBEB' },
];

export const FONTS = [
  { id: 'inter',        name: 'Inter',          family: "'Inter', sans-serif",                  preview: 'Clean & modern' },
  { id: 'merriweather', name: 'Merriweather',   family: "'Merriweather', serif",                preview: 'Elegant serif' },
  { id: 'roboto',       name: 'Roboto Mono',    family: "'Roboto Mono', monospace",             preview: 'Developer style' },
  { id: 'georgia',      name: 'Georgia',        family: 'Georgia, serif',                       preview: 'Classic serif' },
  { id: 'system',       name: 'System UI',      family: 'system-ui, sans-serif',               preview: 'Native system' },
  { id: 'poppins',      name: 'Poppins',        family: "'Poppins', sans-serif",               preview: 'Rounded & friendly' },
  { id: 'playfair',     name: 'Playfair Display',family: "'Playfair Display', serif",          preview: 'Luxury editorial' },
  { id: 'lato',         name: 'Lato',           family: "'Lato', sans-serif",                  preview: 'Humanist sans' },
  { id: 'raleway',      name: 'Raleway',        family: "'Raleway', sans-serif",               preview: 'Stylish & thin' },
  { id: 'opensans',     name: 'Open Sans',      family: "'Open Sans', sans-serif",             preview: 'Highly readable' },
];

export const INITIAL_RESUME = {
  personalInfo: { fullName: '', jobTitle: '', email: '', phone: '', location: '', website: '', summary: '' },
  experience: [],
  education: [],
  projects: [],
  skills: [],
  hobbies: [],
};
