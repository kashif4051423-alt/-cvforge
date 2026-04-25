import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { ResumeProvider } from './context/ResumeContext';
import LandingPage      from './pages/LandingPage';
import TemplatesPage    from './pages/TemplatesPage';
import EditorPage       from './pages/EditorPage';
import DashboardPage    from './pages/DashboardPage';
import ContactPage      from './pages/ContactPage';
import UploadResumePage from './pages/UploadResumePage';

function AboutPage() {
  const nav = useNavigate();
  return (
    <div style={{fontFamily:"'Inter',sans-serif",minHeight:'100vh',background:'#F5F6FA'}}>
      {/* Navbar with clickable logo */}
      <header style={{background:'white',borderBottom:'1px solid #E5E7EB',position:'sticky',top:0,zIndex:50,boxShadow:'0 1px 3px rgba(0,0,0,0.06)'}}>
        <div style={{maxWidth:1200,margin:'0 auto',padding:'0 24px',height:60,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <button onClick={()=>nav('/')} style={{display:'flex',alignItems:'center',gap:8,background:'none',border:'none',cursor:'pointer',padding:0}}>
            <span style={{width:32,height:32,borderRadius:8,background:'linear-gradient(135deg,#2563EB,#1E3A8A)',display:'flex',alignItems:'center',justifyContent:'center'}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 4v16M6 12l8-8M6 12l8 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <span style={{fontWeight:800,fontSize:15,color:'#111'}}>kash<span style={{color:'#2563EB'}}>CV</span>Builder</span>
          </button>
          <button onClick={()=>nav('/')} style={{padding:'8px 16px',fontSize:14,fontWeight:600,color:'#374151',border:'1px solid #E5E7EB',borderRadius:10,background:'white',cursor:'pointer'}}>Back to Home</button>
        </div>
      </header>
      {/* Hero */}
      <section style={{background:'linear-gradient(135deg,#1E3A8A,#2563EB)',padding:'80px 24px',textAlign:'center',color:'white'}}>
        <h1 style={{fontSize:'clamp(2rem,4vw,3.5rem)',fontWeight:900,marginBottom:16,lineHeight:1.2}}>About kashCVBuilder</h1>
        <p style={{fontSize:18,color:'rgba(255,255,255,0.82)',maxWidth:600,margin:'0 auto',lineHeight:1.75}}>We help professionals land their dream job with a resume that stands out — beautifully designed, ATS-optimized, built in minutes.</p>
      </section>
      {/* Stats + Mission */}
      <section style={{padding:'64px 24px',background:'white',textAlign:'center'}}>
        <div style={{maxWidth:900,margin:'0 auto'}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:20,marginBottom:56}}>
            {[{v:'500K+',l:'Resumes Created'},{v:'50+',l:'Templates'},{v:'120+',l:'Countries'},{v:'4.9★',l:'Avg Rating'}].map((s,i)=>(
              <div key={i} style={{padding:24,borderRadius:16,background:'#F9FAFB',border:'1px solid #F3F4F6'}}>
                <div style={{fontSize:32,fontWeight:900,color:'#2563EB',marginBottom:6}}>{s.v}</div>
                <div style={{fontSize:13,color:'#6B7280'}}>{s.l}</div>
              </div>
            ))}
          </div>
          <h2 style={{fontSize:'clamp(1.5rem,3vw,2rem)',fontWeight:900,color:'#111',marginBottom:16}}>Our Mission</h2>
          <p style={{fontSize:16,color:'#6B7280',lineHeight:1.8,maxWidth:650,margin:'0 auto 40px'}}>To democratize professional resume building — making it fast, beautiful, and accessible to everyone, everywhere in the world.</p>
          <button onClick={()=>nav('/templates')} style={{padding:'14px 36px',fontSize:15,fontWeight:700,color:'white',border:'none',borderRadius:12,background:'linear-gradient(135deg,#2563EB,#1E3A8A)',cursor:'pointer',boxShadow:'0 8px 24px rgba(37,99,235,0.35)'}}>
            Get Started Free
          </button>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  return (
    <ResumeProvider>
      <Routes>
        <Route path="/"          element={<LandingPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/editor"    element={<EditorPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/contact"   element={<ContactPage />} />
        <Route path="/about"     element={<AboutPage />} />
        <Route path="/upload"    element={<UploadResumePage />} />
        <Route path="*"          element={<Navigate to="/" replace />} />
      </Routes>
    </ResumeProvider>
  );
}
