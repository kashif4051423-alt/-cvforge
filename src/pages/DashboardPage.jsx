import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, Trash2, Edit3, Download, LogOut, Loader2 } from 'lucide-react';
import Brand from '../components/ui/Brand';
import { useAuth } from '../context/AuthContext';
import { useResume } from '../context/ResumeContext';
import { getUserResumes, deleteResume } from '../services/resumeService';
import { COLOR_THEMES } from '../data/templates';
import usePageTitle from '../hooks/usePageTitle';

function themeColor(id) {
  return COLOR_THEMES.find(t => t.id === id)?.primary || '#2563EB';
}

export default function DashboardPage() {
  usePageTitle('My Resumes');

  const navigate  = useNavigate();
  const { user, logOut } = useAuth();
  const { loadResume, resetResume } = useResume();

  const [resumes, setResumes]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    if (!user) { navigate('/templates'); return; }
    getUserResumes(user.id)
      .then(setResumes)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user, navigate]);

  const handleNew    = () => { resetResume(); navigate('/templates'); };
  const handleEdit   = (resume) => { loadResume(resume); navigate('/editor'); };
  const handleLogout = async () => { await logOut(); navigate('/templates'); };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this resume? This action cannot be undone.')) return;
    setDeleting(id);
    await deleteResume(id, user.id).catch(console.error);
    setResumes(p => p.filter(r => r.id !== id));
    setDeleting(null);
  };

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'there';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3.5 flex items-center justify-between shadow-sm sticky top-0 z-20">
        <Brand size="md" />

        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500 dark:text-slate-400 hidden sm:block">
            Hi, <span className="font-semibold text-slate-700 dark:text-slate-200">{displayName}</span>
          </span>
          <button
            onClick={handleNew}
            className="inline-flex items-center gap-2 px-4 py-2 text-white text-sm font-bold rounded-xl shadow-lg transition-all active:scale-95 hover:opacity-90"
            style={{ background: 'linear-gradient(135deg,#2563EB,#1E3A8A)', boxShadow: '0 4px 14px -2px #2563EB55' }}
          >
            <Plus size={15} /> New Resume
          </button>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium rounded-xl transition-all"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-10">

        {/* ── Page title ─────────────────────────────────────────────────── */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">My Resumes</h1>
          <p className="text-sm text-slate-400">
            {resumes.length} resume{resumes.length !== 1 ? 's' : ''} saved to your account
          </p>
        </div>

        {/* ── Loading state ───────────────────────────────────────────────── */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 size={32} className="animate-spin" style={{ color: '#2563EB' }} />
          </div>

        /* ── Empty state ────────────────────────────────────────────────── */
        ) : resumes.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: 'linear-gradient(135deg,#EFF6FF,#DBEAFE)' }}>
              <FileText size={36} style={{ color: '#2563EB' }} />
            </div>
            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-2">No resumes yet</h3>
            <p className="text-slate-400 mb-6 text-sm">Create your first resume to get started with kashCVBuilder.</p>
            <button
              onClick={handleNew}
              className="inline-flex items-center gap-2 px-6 py-3 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 hover:opacity-90"
              style={{ background: 'linear-gradient(135deg,#2563EB,#1E3A8A)', boxShadow: '0 8px 24px -4px #2563EB55' }}
            >
              <Plus size={16} /> Create Resume
            </button>
          </div>

        /* ── Resume grid ────────────────────────────────────────────────── */
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">

            {/* New resume card */}
            <button
              onClick={handleNew}
              className="h-52 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 flex flex-col items-center justify-center gap-3 text-slate-400 hover:text-blue-500 transition-all group focus:outline-none"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 flex items-center justify-center transition-colors">
                <Plus size={22} />
              </div>
              <span className="text-sm font-bold">New Resume</span>
            </button>

            {/* Saved resumes */}
            {resumes.map(resume => {
              const color = themeColor(resume.color_theme);
              return (
                <div
                  key={resume.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col"
                >
                  <div className="h-1.5 w-full" style={{ background: color }} />
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: color + '18' }}>
                        <FileText size={18} style={{ color }} />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 capitalize bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg">
                        {resume.template}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-1 truncate">{resume.title}</h3>
                    <p className="text-xs text-slate-400 mb-4 flex-1">
                      Updated {new Date(resume.updated_at).toLocaleDateString()}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(resume)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-all focus:outline-none"
                      >
                        <Edit3 size={13} /> Edit
                      </button>
                      <button
                        onClick={() => handleEdit(resume)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-xl text-white transition-all hover:opacity-90 focus:outline-none"
                        style={{ background: color }}
                      >
                        <Download size={13} /> Download
                      </button>
                      <button
                        onClick={() => handleDelete(resume.id)}
                        disabled={deleting === resume.id}
                        className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all focus:outline-none"
                        title="Delete resume"
                      >
                        {deleting === resume.id
                          ? <Loader2 size={14} className="animate-spin" />
                          : <Trash2 size={14} />}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
