import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, X, CheckCircle, ArrowRight } from 'lucide-react';
import Brand from '../components/ui/Brand';

export default function UploadResumePage() {
  const navigate = useNavigate();
  const fileRef = useRef();
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');

  const ACCEPTED = ['.pdf', '.docx', '.doc'];

  const handleFile = (f) => {
    if (!f) return;
    const ext = '.' + f.name.split('.').pop().toLowerCase();
    if (!ACCEPTED.includes(ext)) {
      setError('Unsupported format. Please upload a .pdf or .docx file.');
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      setError('File too large. Maximum size is 10MB.');
      return;
    }
    setError('');
    setFile(f);
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    handleFile(f);
  }, []);

  const onDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);

  const handleContinue = () => {
    // In a real app, parse the file and pre-fill the editor
    // For now, navigate to editor with the sample data
    navigate('/editor');
  };

  return (
    <div style={{ fontFamily: "'Inter',sans-serif", minHeight: '100vh', background: '#F5F6FA' }}>

      {/* Navbar */}
      <header style={{ background: 'white', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 50, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Brand size="md" linkTo="/" />
          <button onClick={() => navigate('/')} style={{ padding: '8px 16px', fontSize: 14, fontWeight: 600, color: '#374151', border: '1px solid #E5E7EB', borderRadius: 10, background: 'white', cursor: 'pointer' }}>
            Back
          </button>
        </div>
      </header>

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '64px 24px' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h1 style={{ fontSize: 'clamp(1.75rem,4vw,2.5rem)', fontWeight: 900, color: '#111', marginBottom: 12 }}>
            I already have a resume
          </h1>
          <p style={{ fontSize: 16, color: '#6B7280', lineHeight: 1.7 }}>
            Upload your existing resume and we will help you improve it with better formatting, templates, and content suggestions.
          </p>
        </div>

        {/* Upload area */}
        {!file ? (
          <div
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onClick={() => fileRef.current?.click()}
            style={{
              border: `2px dashed ${dragging ? '#2563EB' : '#D1D5DB'}`,
              borderRadius: 16,
              background: dragging ? '#EFF6FF' : 'white',
              padding: '80px 40px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: dragging ? '0 0 0 4px #2563EB20' : 'none',
            }}
          >
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.docx,.doc"
              style={{ display: 'none' }}
              onChange={e => handleFile(e.target.files[0])}
            />

            <div style={{ width: 56, height: 56, margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Upload size={40} color={dragging ? '#2563EB' : '#9CA3AF'} strokeWidth={1.5} />
            </div>

            <p style={{ fontSize: 15, color: '#374151', marginBottom: 6, fontWeight: 500 }}>
              Drag & drop your resume here.
            </p>
            <p style={{ fontSize: 13, color: '#9CA3AF', marginBottom: 24 }}>
              Supported formats: .pdf, .docx
            </p>

            <button
              onClick={e => { e.stopPropagation(); fileRef.current?.click(); }}
              style={{
                padding: '10px 24px', fontSize: 14, fontWeight: 600,
                color: '#2563EB', border: '1.5px solid #2563EB',
                borderRadius: 9999, background: 'white', cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 6,
                transition: 'all 0.15s',
              }}
            >
              <span style={{ fontSize: 16 }}>+</span> Upload from device
            </button>

            {error && (
              <p style={{ marginTop: 16, fontSize: 13, color: '#EF4444', background: '#FEF2F2', padding: '8px 16px', borderRadius: 8, display: 'inline-block' }}>
                {error}
              </p>
            )}
          </div>
        ) : (
          /* File selected state */
          <div style={{ background: 'white', borderRadius: 16, padding: 32, border: '1px solid #E5E7EB', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <div style={{ width: 52, height: 52, borderRadius: 12, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <FileText size={24} color="#2563EB" />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 700, fontSize: 15, color: '#111', marginBottom: 2 }}>{file.name}</p>
                <p style={{ fontSize: 13, color: '#6B7280' }}>{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle size={20} color="#059669" />
                <span style={{ fontSize: 13, color: '#059669', fontWeight: 600 }}>Ready</span>
              </div>
              <button
                onClick={() => setFile(null)}
                style={{ padding: 6, borderRadius: 8, background: '#F3F4F6', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X size={16} color="#6B7280" />
              </button>
            </div>

            <div style={{ background: '#F9FAFB', borderRadius: 12, padding: '16px 20px', marginBottom: 24, border: '1px solid #F3F4F6' }}>
              <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.7 }}>
                ✅ Your resume will be imported into the editor where you can choose a new template, update content, and export as PDF.
              </p>
            </div>

            <button
              onClick={handleContinue}
              style={{
                width: '100%', padding: '14px', fontSize: 15, fontWeight: 700,
                color: 'white', border: 'none', borderRadius: 12,
                background: 'linear-gradient(135deg,#2563EB,#1E3A8A)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                boxShadow: '0 8px 24px rgba(37,99,235,0.35)',
              }}
            >
              Continue to Editor <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* Or create new */}
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <p style={{ fontSize: 14, color: '#9CA3AF' }}>
            Don't have a resume yet?{' '}
            <button
              onClick={() => navigate('/templates')}
              style={{ color: '#2563EB', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', fontSize: 14 }}
            >
              Create one from scratch →
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
