import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_RESUME, COLOR_THEMES } from '../data/templates';
import { SAMPLE_RESUME } from '../data/sampleResume';

const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(() => {
    try {
      const s = localStorage.getItem('guestResume');
      // If no saved data, pre-fill with sample data for better first-run UX
      return s ? JSON.parse(s) : SAMPLE_RESUME;
    } catch { return SAMPLE_RESUME; }
  });

  const [template, setTemplate]     = useState(() => localStorage.getItem('guestTemplate') || 'classic');
  const [colorTheme, setColorTheme] = useState(() => localStorage.getItem('guestColor') || 'blue');
  const [font, setFont]             = useState(() => localStorage.getItem('guestFont') || 'inter');
  const [currentId, setCurrentId]   = useState(null);

  // Persist guest state
  useEffect(() => { localStorage.setItem('guestResume', JSON.stringify(resumeData)); }, [resumeData]);
  useEffect(() => { localStorage.setItem('guestTemplate', template); }, [template]);
  useEffect(() => { localStorage.setItem('guestColor', colorTheme); }, [colorTheme]);
  useEffect(() => { localStorage.setItem('guestFont', font); }, [font]);

  // Apply CSS variables whenever color theme changes
  useEffect(() => {
    const t = COLOR_THEMES.find(c => c.id === colorTheme) || COLOR_THEMES[1];
    const r = document.documentElement;
    r.style.setProperty('--resume-primary', t.primary);
    r.style.setProperty('--resume-accent',  t.accent);
    r.style.setProperty('--resume-light',   t.light);
  }, [colorTheme]);

  // ── Personal info ────────────────────────────────────────────────────────
  const updatePersonalInfo = useCallback((field, value) =>
    setResumeData(p => ({ ...p, personalInfo: { ...p.personalInfo, [field]: value } })), []);

  // ── Experience ───────────────────────────────────────────────────────────
  const addExperience = useCallback(() =>
    setResumeData(p => ({
      ...p,
      experience: [...p.experience, { id: `exp-${Date.now()}`, company: '', position: '', startDate: '', endDate: '', description: '' }],
    })), []);

  const updateExperience = useCallback((id, field, value) =>
    setResumeData(p => ({ ...p, experience: p.experience.map(e => e.id === id ? { ...e, [field]: value } : e) })), []);

  const removeExperience = useCallback((id) =>
    setResumeData(p => ({ ...p, experience: p.experience.filter(e => e.id !== id) })), []);

  // ── Education ────────────────────────────────────────────────────────────
  const addEducation = useCallback(() =>
    setResumeData(p => ({
      ...p,
      education: [...p.education, { id: `edu-${Date.now()}`, school: '', degree: '', startDate: '', endDate: '', description: '' }],
    })), []);

  const updateEducation = useCallback((id, field, value) =>
    setResumeData(p => ({ ...p, education: p.education.map(e => e.id === id ? { ...e, [field]: value } : e) })), []);

  const removeEducation = useCallback((id) =>
    setResumeData(p => ({ ...p, education: p.education.filter(e => e.id !== id) })), []);

  // ── Projects ─────────────────────────────────────────────────────────────
  const addProject = useCallback(() =>
    setResumeData(p => ({
      ...p,
      projects: [...(p.projects || []), { id: `proj-${Date.now()}`, name: '', url: '', description: '' }],
    })), []);

  const updateProject = useCallback((id, field, value) =>
    setResumeData(p => ({ ...p, projects: (p.projects || []).map(pr => pr.id === id ? { ...pr, [field]: value } : pr) })), []);

  const removeProject = useCallback((id) =>
    setResumeData(p => ({ ...p, projects: (p.projects || []).filter(pr => pr.id !== id) })), []);

  // ── Skills / Hobbies ─────────────────────────────────────────────────────
  const updateSkills = useCallback((val) =>
    setResumeData(p => ({ ...p, skills: val.split(',').map(s => s.trim()).filter(Boolean) })), []);

  const updateHobbies = useCallback((val) =>
    setResumeData(p => ({ ...p, hobbies: val.split(',').map(h => h.trim()).filter(Boolean) })), []);

  // ── Load / Reset ─────────────────────────────────────────────────────────
  const loadResume = useCallback((saved) => {
    setResumeData(saved.content);
    setTemplate(saved.template);
    setColorTheme(saved.color_theme);
    setCurrentId(saved.id);
  }, []);

  const resetResume = useCallback(() => {
    setResumeData(INITIAL_RESUME);
    setTemplate('classic');
    setColorTheme('blue');
    setFont('inter');
    setCurrentId(null);
  }, []);

  const loadSample = useCallback(() => {
    setResumeData(SAMPLE_RESUME);
  }, []);

  return (
    <ResumeContext.Provider value={{
      resumeData, template, setTemplate,
      colorTheme, setColorTheme,
      font, setFont,
      currentId, setCurrentId,
      updatePersonalInfo,
      addExperience, updateExperience, removeExperience,
      addEducation, updateEducation, removeEducation,
      addProject, updateProject, removeProject,
      updateSkills, updateHobbies,
      loadResume, resetResume, loadSample,
    }}>
      {children}
    </ResumeContext.Provider>
  );
}

export const useResume = () => useContext(ResumeContext);
