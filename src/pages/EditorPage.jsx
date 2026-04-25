import React, { useRef, useState, useCallback, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { Download, Save, Moon, Sun, ChevronLeft, Settings, FileText, Eye, Loader2 } from 'lucide-react';
import FormSection from '../components/editor/FormSection';
import AuthModal from '../components/ui/AuthModal';
import Brand from '../components/ui/Brand';
import { useResume } from '../context/ResumeContext';
import { useAuth } from '../context/AuthContext';
import { saveResume } from '../services/resumeService';
import usePageTitle from '../hooks/usePageTitle';

// Lazy-load heavy components
const Preview    = lazy(() => import('../components/editor/Preview'));
const Customizer = lazy(() => import('../components/editor/Customizer'));

const Spinner = () => (
  <div className="flex items-center justify-center h-full min-h-[200px]">
    <Loader2 size={24} className="animate-spin text-blue-500" />
  </div>
);

export default function EditorPage() {
  usePageTitle('Resume Editor');

  const navigate   = useNavigate();
  const previewRef = useRef();
  const { resumeData, template, colorTheme, currentId, setCurrentId } = useResume();
  const { user } = useAuth();

  const [isDark, setIsDark]           = useState(() => document.body.classList.contains('dark'));
  const [showAuth, setShowAuth]       = useState(false);
  const [saving, setSaving]           = useState(false);
  const [activePanel, setActivePanel] = useState('form');   // 'form' | 'customize'
  const [mobileTab, setMobileTab]     = useState('editor'); // 'editor' | 'preview'
  const [saveMsg, setSaveMsg]         = useState('');

  const toggleDark = useCallback(() => {
    document.body.classList.toggle('dark');
    setIsDark(p => !p);
  }, []);

  const generatePDF = useReactToPrint({
    contentRef: previewRef,
    documentTitle: `${resumeData.personalInfo.fullName || 'Resume'}_kashCVBuilder`,
  });

  const handleDownload = useCallback(() => {
    if (!user) { setShowAuth(true); return; }
    generatePDF();
  }, [user, generatePDF]);

  const handleSave = useCallback(async () => {
    if (!user) { setShowAuth(true); return; }
    setSaving(true);
    try {
      const id = await saveResume(user.id, resumeData, template, colorTheme, currentId);
      setCurrentId(id);
      setSaveMsg('Saved!');
      setTimeout(() => setSaveMsg(''), 2500);
    } catch {
      setSaveMsg('Error');
      setTimeout(() => setSaveMsg(''), 3000);
    } finally {
      setSaving(false);
    }
  }, [user, resumeData, template, colorTheme, currentId, setCurrentId]);

  const btn = "inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-xl transition-all duration-150 active:scale-95 focus:outline-none";

  return (
    <>
      <div className="flex flex-col h-screen overflow-hidden bg-slate-100 dark:bg-slate-950 font-sans">

        {/* ── Top bar ──────────────────────────────────────────────────── */}
        <header className="flex items-center justify-between px-3 md:px-4 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm z-20 shrink-0">
          <div className="flex items-center gap-2">
            <button onClick={() => navigate('/templates')} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors focus:outline-none" title="Back">
              <ChevronLeft size={18} />
            </button>
            <Brand size="sm" />
          </div>

          <div className="flex items-center gap-1.5 md:gap-2">
            <button onClick={toggleDark} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors focus:outline-none" title="Toggle dark mode">
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {user && (
              <button onClick={() => navigate('/dashboard')} className={`${btn} hidden sm:inline-flex bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200`}>
                Dashboard
              </button>
            )}

            <button onClick={handleSave} disabled={saving} className={`${btn} text-white shadow-md`}
              style={{ background: saveMsg === 'Saved!' ? '#059669' : 'linear-gradient(135deg,#059669,#047857)' }}>
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              <span className="hidden sm:inline">{saveMsg || (saving ? 'Saving…' : 'Save')}</span>
            </button>

            <button onClick={handleDownload} className={`${btn} text-white shadow-md`}
              style={{ background: 'linear-gradient(135deg,#2563EB,#1E3A8A)' }}>
              <Download size={14} />
              <span className="hidden sm:inline">Export PDF</span>
            </button>
          </div>
        </header>

        {/* ── Mobile tab bar ───────────────────────────────────────────── */}
        <div className="flex lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
          {[
            { id: 'editor',  Icon: FileText, label: 'Editor'  },
            { id: 'preview', Icon: Eye,      label: 'Preview' },
          ].map(tab => (
            <button key={tab.id} onClick={() => setMobileTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-semibold transition-all border-b-2 focus:outline-none
                ${mobileTab === tab.id ? 'border-blue-600 text-blue-600 dark:text-blue-400' : 'border-transparent text-slate-500 dark:text-slate-400'}`}>
              <tab.Icon size={14} /> {tab.label}
            </button>
          ))}
        </div>

        {/* ── Body ─────────────────────────────────────────────────────── */}
        <div className="flex flex-1 overflow-hidden">

          {/* Left panel — hidden on mobile when preview tab active */}
          <div className={`
            w-full lg:w-[420px] xl:w-[460px] shrink-0 flex flex-col
            bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800
            overflow-hidden print:hidden
            ${mobileTab === 'preview' ? 'hidden lg:flex' : 'flex'}
          `}>
            {/* Panel tabs (desktop) */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 shrink-0 bg-slate-50 dark:bg-slate-900/50">
              {[
                { id: 'form',      Icon: FileText, label: 'Content' },
                { id: 'customize', Icon: Settings, label: 'Design'  },
              ].map(tab => (
                <button key={tab.id} onClick={() => setActivePanel(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold transition-all border-b-2 focus:outline-none
                    ${activePanel === tab.id ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900' : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}>
                  <tab.Icon size={14} /> {tab.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto">
              <Suspense fallback={<Spinner />}>
                {activePanel === 'form'
                  ? <div className="p-4 md:p-5"><FormSection /></div>
                  : <Customizer />}
              </Suspense>
            </div>
          </div>

          {/* Preview panel — hidden on mobile when editor tab active */}
          <div className={`
            flex-1 overflow-y-auto bg-slate-200 dark:bg-slate-800/40
            print:p-0 print:bg-white print:block
            ${mobileTab === 'editor' ? 'hidden lg:flex lg:flex-col' : 'flex flex-col'}
          `}>
            {/* Mobile preview header */}
            <div className="lg:hidden flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Live Preview</span>
              <button onClick={handleDownload} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white rounded-lg focus:outline-none"
                style={{ background: 'linear-gradient(135deg,#2563EB,#1E3A8A)' }}>
                <Download size={12} /> Export PDF
              </button>
            </div>

          {/* Preview content */}
            <div className="flex-1 overflow-y-auto p-3 md:p-6 flex justify-center">
              {/* Scale down on mobile for better fit */}
              <div className="w-full max-w-[794px]">
                <Suspense fallback={<Spinner />}>
                  <Preview previewRef={previewRef} />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showAuth && (
        <AuthModal
          colorTheme={colorTheme}
          reason="download"
          onClose={() => setShowAuth(false)}
          onSuccess={() => setTimeout(() => generatePDF(), 300)}
        />
      )}
    </>
  );
}
