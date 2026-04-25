import React, { useEffect, useState } from 'react';
import { Plus, FileText, Trash2, Edit3, Download, LogOut, LayoutTemplate } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getUserResumes, deleteResume } from '../services/resumeService';

const COLOR_THEMES = [
  { id: 'indigo',  primary: '#4F46E5' }, { id: 'blue',    primary: '#2563EB' },
  { id: 'emerald', primary: '#059669' }, { id: 'rose',    primary: '#E11D48' },
  { id: 'amber',   primary: '#D97706' }, { id: 'violet',  primary: '#7C3AED' },
  { id: 'cyan',    primary: '#0891B2' }, { id: 'slate',   primary: '#334155' },
];

export default function Dashboard({ onNewResume, onEditResume }) {
  const { user, logOut } = useAuth();
  const [resumes, setResumes]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    if (!user) return;
    getUserResumes(user.id)
      .then(setResumes)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this resume?')) return;
    setDeleting(id);
    await deleteResume(id).catch(console.error);
    setResumes(prev => prev.filter(r => r.id !== id));
    setDeleting(null);
  };

  const themeColor = (id) => COLOR_THEMES.find(t => t.id === id)?.primary || '#4F46E5';
  const displayName = user?.user_metadata?.full_name || user?.email || 'there';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <span className="bg-blue-600 text-white p-2 rounded-xl shadow-lg shadow-blue-500/30">
            <LayoutTemplate size={22} />
          </span>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Resume Builder</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Welcome back, {displayName}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onNewResume}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-lg shadow-blue-500/20 transition-all active:scale-95"
          >
            <Plus size={16} /> New Resume
          </button>
          <button
            onClick={logOut}
            className="inline-flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium rounded-xl transition-all"
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">My Resumes</h2>
          <span className="text-sm text-slate-400">{resumes.length} resume{resumes.length !== 1 ? 's' : ''}</span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
            ))}
          </div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <FileText size={36} className="text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">No resumes yet</h3>
            <p className="text-slate-400 mb-6">Create your first resume to get started.</p>
            <button
              onClick={onNewResume}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 transition-all active:scale-95"
            >
              <Plus size={18} /> Create Resume
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* New resume card */}
            <button
              onClick={onNewResume}
              className="h-48 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 flex flex-col items-center justify-center gap-3 text-slate-400 hover:text-blue-500 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 flex items-center justify-center transition-colors">
                <Plus size={24} />
              </div>
              <span className="text-sm font-semibold">New Resume</span>
            </button>

            {resumes.map(resume => (
              <div
                key={resume.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all overflow-hidden"
              >
                <div className="h-1.5 w-full" style={{ background: themeColor(resume.color_theme) }} />
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: themeColor(resume.color_theme) + '20' }}>
                      <FileText size={18} style={{ color: themeColor(resume.color_theme) }} />
                    </div>
                    <span className="text-xs text-slate-400 capitalize bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg">
                      {resume.template}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1 truncate">{resume.title}</h3>
                  <p className="text-xs text-slate-400 mb-4">
                    Updated {new Date(resume.updated_at).toLocaleDateString()}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEditResume(resume)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-sm font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-all"
                    >
                      <Edit3 size={14} /> Edit
                    </button>
                    <button
                      onClick={() => onEditResume(resume, true)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-sm font-semibold rounded-xl text-white transition-all"
                      style={{ background: themeColor(resume.color_theme) }}
                    >
                      <Download size={14} /> Download
                    </button>
                    <button
                      onClick={() => handleDelete(resume.id)}
                      disabled={deleting === resume.id}
                      className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
