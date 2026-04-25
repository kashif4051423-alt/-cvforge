import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, LayoutGrid } from 'lucide-react';
import TemplateCard from '../components/templates/TemplateCard';
import Brand from '../components/ui/Brand';
import { TEMPLATES, CATEGORIES } from '../data/templates';
import { useResume } from '../context/ResumeContext';
import { useAuth } from '../context/AuthContext';
import usePageTitle from '../hooks/usePageTitle';

export default function TemplatesPage() {
  usePageTitle('Choose a Template');

  const navigate = useNavigate();
  const { setTemplate } = useResume();
  const { user, logOut } = useAuth();

  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState('All');
  const [search, setSearch]     = useState('');

  const filtered = TEMPLATES.filter(t => {
    const matchCat    = category === 'All' || t.tags.includes(category);
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) ||
                        t.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleStart = (templateId) => {
    setTemplate(templateId);
    navigate('/editor');
  };

  const handleSkip = () => {
    setTemplate('classic');
    navigate('/editor');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">

      {/* ── Navbar ─────────────────────────────────────────────────────── */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <Brand size="md" />

        <nav className="flex items-center gap-1">
          {user ? (
            <>
              <button
                onClick={() => navigate('/dashboard')}
                className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all"
              >
                Dashboard
              </button>
              <button
                onClick={logOut}
                className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
              >
                Sign Out
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate('/editor')}
              className="px-4 py-2 text-sm font-semibold text-white rounded-lg transition-all active:scale-95"
              style={{ background: 'linear-gradient(135deg,#2563EB,#1E3A8A)' }}
            >
              Get Started
            </button>
          )}
        </nav>
      </header>

      <main className="max-w-7xl mx-auto w-full px-4 md:px-6 py-8 md:py-12">

        {/* ── Hero ───────────────────────────────────────────────────────── */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4 border"
            style={{ background: '#EFF6FF', color: '#2563EB', borderColor: '#BFDBFE' }}>
            <LayoutGrid size={12} /> {TEMPLATES.length} Professional Templates
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight leading-tight">
            Build Your Resume with<br />
            <span style={{ color: '#2563EB' }}>kashCVBuilder</span>
          </h1>
          <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-2">
            Choose a professionally designed template, fill in your details, and export a polished PDF — in minutes.
          </p>
          <button
            onClick={handleSkip}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:underline transition-colors"
          >
            Choose later
          </button>
        </div>

        {/* ── Filters ────────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 border
                  ${category === cat
                    ? 'text-white border-transparent shadow-md'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600'}`}
                style={category === cat ? { background: 'linear-gradient(135deg,#2563EB,#1E3A8A)' } : {}}
              >
                {cat === 'All' && <LayoutGrid size={13} />}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── Template Grid ──────────────────────────────────────────────── */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-400 text-sm">No templates found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filtered.map(t => (
              <TemplateCard
                key={t.id}
                template={t}
                isSelected={selected === t.id}
                onSelect={setSelected}
                onStart={handleStart}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
