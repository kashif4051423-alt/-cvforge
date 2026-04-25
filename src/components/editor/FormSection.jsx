import React, { memo, useCallback } from 'react';
import { Plus, Trash2, User, Briefcase, GraduationCap, Wrench, Heart, Code, Wand2 } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

const inp = "w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all";
const lbl = "block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1";

const Field = memo(function Field({ label, children }) {
  return <div><label className={lbl}>{label}</label>{children}</div>;
});

const Card = memo(function Card({ title, onRemove, children }) {
  return (
    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</span>
        <button onClick={onRemove} className="p-1 rounded-md text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors focus:outline-none">
          <Trash2 size={14} />
        </button>
      </div>
      {children}
    </div>
  );
});

const AddBtn = memo(function AddBtn({ onClick, label }) {
  return (
    <button onClick={onClick}
      className="w-full py-2.5 border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 rounded-xl text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm font-semibold flex items-center justify-center gap-2 transition-all focus:outline-none">
      <Plus size={15} /> {label}
    </button>
  );
});

const Section = memo(function Section({ icon: Icon, title, children }) {
  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-white">
        <span className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"><Icon size={15} /></span>
        {title}
      </h3>
      {children}
    </div>
  );
});

export default function FormSection() {
  const {
    resumeData, loadSample,
    updatePersonalInfo,
    addExperience, updateExperience, removeExperience,
    addEducation, updateEducation, removeEducation,
    addProject, updateProject, removeProject,
    updateSkills, updateHobbies,
  } = useResume();

  const { personalInfo, experience, education, projects = [], skills, hobbies } = resumeData;

  return (
    <div className="space-y-8">

      {/* Sample data banner */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
        <div>
          <p className="text-xs font-bold text-blue-700 dark:text-blue-300">Need inspiration?</p>
          <p className="text-xs text-blue-500 dark:text-blue-400">Load sample data to see how it looks</p>
        </div>
        <button
          onClick={loadSample}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-all active:scale-95 focus:outline-none"
        >
          <Wand2 size={12} /> Load Sample
        </button>
      </div>

      {/* Personal Info */}
      <Section icon={User} title="Personal Information">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Full Name">
            <input className={inp} value={personalInfo.fullName} onChange={e => updatePersonalInfo('fullName', e.target.value)} placeholder="John Doe" />
          </Field>
          <Field label="Job Title">
            <input className={inp} value={personalInfo.jobTitle} onChange={e => updatePersonalInfo('jobTitle', e.target.value)} placeholder="Software Engineer" />
          </Field>
          <Field label="Email">
            <input className={inp} type="email" value={personalInfo.email} onChange={e => updatePersonalInfo('email', e.target.value)} placeholder="john@example.com" />
          </Field>
          <Field label="Phone">
            <input className={inp} type="tel" value={personalInfo.phone} onChange={e => updatePersonalInfo('phone', e.target.value)} placeholder="+1 555 000 0000" />
          </Field>
          <Field label="Location">
            <input className={inp} value={personalInfo.location} onChange={e => updatePersonalInfo('location', e.target.value)} placeholder="City, Country" />
          </Field>
          <Field label="Website">
            <input className={inp} value={personalInfo.website} onChange={e => updatePersonalInfo('website', e.target.value)} placeholder="yoursite.dev" />
          </Field>
        </div>
        <Field label="Professional Summary">
          <textarea className={`${inp} min-h-[90px] resize-y`} value={personalInfo.summary} onChange={e => updatePersonalInfo('summary', e.target.value)} placeholder="Brief overview of your background and goals..." />
        </Field>
      </Section>

      {/* Experience */}
      <Section icon={Briefcase} title="Experience">
        <div className="space-y-3">
          {experience.map((exp, i) => (
            <Card key={exp.id} title={`Experience ${i + 1}`} onRemove={() => removeExperience(exp.id)}>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Company">
                  <input className={inp} value={exp.company} onChange={e => updateExperience(exp.id, 'company', e.target.value)} placeholder="Company Name" />
                </Field>
                <Field label="Position">
                  <input className={inp} value={exp.position} onChange={e => updateExperience(exp.id, 'position', e.target.value)} placeholder="Job Title" />
                </Field>
                <Field label="Start Date">
                  <input className={inp} type="month" value={exp.startDate} onChange={e => updateExperience(exp.id, 'startDate', e.target.value)} />
                </Field>
                <Field label="End Date">
                  <input className={inp} value={exp.endDate} onChange={e => updateExperience(exp.id, 'endDate', e.target.value)} placeholder="Present" />
                </Field>
              </div>
              <Field label="Description">
                <textarea className={`${inp} min-h-[80px] font-mono text-xs resize-y`} value={exp.description} onChange={e => updateExperience(exp.id, 'description', e.target.value)} placeholder="- Key achievements and responsibilities..." />
              </Field>
            </Card>
          ))}
          <AddBtn onClick={addExperience} label="Add Experience" />
        </div>
      </Section>

      {/* Education */}
      <Section icon={GraduationCap} title="Education">
        <div className="space-y-3">
          {education.map((edu, i) => (
            <Card key={edu.id} title={`Education ${i + 1}`} onRemove={() => removeEducation(edu.id)}>
              <div className="grid grid-cols-2 gap-3">
                <Field label="School">
                  <input className={inp} value={edu.school} onChange={e => updateEducation(edu.id, 'school', e.target.value)} placeholder="University Name" />
                </Field>
                <Field label="Degree">
                  <input className={inp} value={edu.degree} onChange={e => updateEducation(edu.id, 'degree', e.target.value)} placeholder="Bachelor of..." />
                </Field>
                <Field label="Start Date">
                  <input className={inp} type="month" value={edu.startDate} onChange={e => updateEducation(edu.id, 'startDate', e.target.value)} />
                </Field>
                <Field label="End Date">
                  <input className={inp} type="month" value={edu.endDate} onChange={e => updateEducation(edu.id, 'endDate', e.target.value)} />
                </Field>
              </div>
              <Field label="Notes">
                <textarea className={`${inp} min-h-[60px] resize-y`} value={edu.description} onChange={e => updateEducation(edu.id, 'description', e.target.value)} placeholder="Honors, GPA, coursework..." />
              </Field>
            </Card>
          ))}
          <AddBtn onClick={addEducation} label="Add Education" />
        </div>
      </Section>

      {/* Projects */}
      <Section icon={Code} title="Projects">
        <div className="space-y-3">
          {projects.map((pr, i) => (
            <Card key={pr.id} title={`Project ${i + 1}`} onRemove={() => removeProject(pr.id)}>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Project Name">
                  <input className={inp} value={pr.name} onChange={e => updateProject(pr.id, 'name', e.target.value)} placeholder="My Awesome Project" />
                </Field>
                <Field label="URL / Link">
                  <input className={inp} value={pr.url} onChange={e => updateProject(pr.id, 'url', e.target.value)} placeholder="github.com/you/project" />
                </Field>
              </div>
              <Field label="Description">
                <textarea className={`${inp} min-h-[70px] resize-y`} value={pr.description} onChange={e => updateProject(pr.id, 'description', e.target.value)} placeholder="What it does, tech used, impact..." />
              </Field>
            </Card>
          ))}
          <AddBtn onClick={addProject} label="Add Project" />
        </div>
      </Section>

      {/* Skills */}
      <Section icon={Wrench} title="Skills">
        <Field label="Skills (comma separated)">
          <textarea className={`${inp} min-h-[80px] resize-y`} value={skills.join(', ')} onChange={e => updateSkills(e.target.value)} placeholder="React, TypeScript, Node.js, Supabase..." />
        </Field>
      </Section>

      {/* Interests */}
      <Section icon={Heart} title="Interests">
        <Field label="Interests (comma separated)">
          <textarea className={`${inp} min-h-[60px] resize-y`} value={hobbies.join(', ')} onChange={e => updateHobbies(e.target.value)} placeholder="Open Source, Rock Climbing, Photography..." />
        </Field>
      </Section>
    </div>
  );
}
