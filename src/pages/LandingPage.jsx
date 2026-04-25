import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star, ChevronDown, ChevronLeft, ChevronRight, FileText, Edit3, Download, Layout, Clock, CheckSquare, Shield, Zap, Check } from 'lucide-react';
import Brand from '../components/ui/Brand';
import { useAuth } from '../context/AuthContext';
import usePageTitle from '../hooks/usePageTitle';

// COLOR_DOTS linked to SLIDER_TEMPLATES — clicking a dot changes template color + preview
const COLOR_DOTS = [
  { color: '#2563EB', templateId: 'classic',      name: 'Ocean Blue'   },
  { color: '#111111', templateId: 'executive',    name: 'Midnight'     },
  { color: '#E11D48', templateId: 'bold',         name: 'Rose Red'     },
  { color: '#F97316', templateId: 'startup',      name: 'Orange'       },
  { color: '#059669', templateId: 'infographic',  name: 'Emerald'      },
  { color: '#7C3AED', templateId: 'creative',     name: 'Violet'       },
  { color: '#6B7280', templateId: 'corporate',    name: 'Slate'        },
  { color: '#0891B2', templateId: 'modern',       name: 'Cyan'         },
  { color: '#1E3A5F', templateId: 'professional', name: 'Navy'         },
  { color: '#374151', templateId: 'minimalist',   name: 'Charcoal'     },
];

const SLIDER_TEMPLATES = [
  { id: 'classic',      name: 'Helen Hart',   role: 'Business Analyst',   color: '#2563EB' },
  { id: 'modern',       name: 'Maria Dean',   role: 'Sales Manager',      color: '#0891B2' },
  { id: 'infographic',  name: 'Alisha Hill',  role: 'Accountant',         color: '#059669' },
  { id: 'professional', name: 'Ethan Cole',   role: 'Marketing Director', color: '#1E3A5F' },
  { id: 'creative',     name: 'Sofia Reyes',  role: 'UX Designer',        color: '#7C3AED' },
  { id: 'executive',    name: 'James Park',   role: 'Product Manager',    color: '#0F172A' },
  { id: 'bold',         name: 'Aria Chen',    role: 'Data Scientist',     color: '#E11D48' },
  { id: 'minimalist',   name: 'Tom Walker',   role: 'Software Engineer',  color: '#374151' },
];

const LANGUAGES = [
  'English','Español','Français','Deutsch','Italiano','Português','Polski','Nederlands',
  'Русский','中文','日本語','한국어','العربية','हिन्दी','Türkçe','Svenska','Norsk','Dansk',
  'Suomi','Čeština','Magyar','Română','Slovenčina','Hrvatski','Bahasa Indonesia','Bahasa Melayu',
  'Tiếng Việt','ภาษาไทย','Filipino','Kiswahili','Afrikaans','Ελληνικά','עברית','فارسی',
  'Українська','Беларуская','Català','Galego','Euskara','Latviešu','Lietuvių','Eesti',
  'Slovenščina','Srpski','Bosanski','Shqip','Македонски','Монгол','ქართული','Հայերեն',
];

// Template preview card with real dummy data text + hover effects
function TemplateSlideCard({ tpl, isActive, isHovered, onClick, onChoose, onMouseEnter, onMouseLeave }) {
  const c = tpl.color;
  const highlighted = isActive || isHovered;

  // Real dummy data per person
  const personData = {
    'Helen Hart':  { exp1:'Senior Analyst @ Blink Group',    exp2:'Analyst @ DataCorp',       skills:['SQL','Tableau','Python','Excel'],    sum:'8+ years driving data-informed decisions across Fortune 500 companies.' },
    'Maria Dean':  { exp1:'Regional Manager @ TechCorp',     exp2:'Sales Lead @ StartupXYZ',  skills:['Salesforce','CRM','B2B','Strategy'], sum:'Led teams of 20+ achieving 140% of annual quota consistently.' },
    'Alisha Hill': { exp1:'Senior Accountant @ Finance Plus', exp2:'Accountant @ BankCo',      skills:['QuickBooks','GAAP','Excel','SAP'],   sum:'CPA with 6 years in corporate finance and audit management.' },
    'Ethan Cole':  { exp1:'Director @ BrandCo',              exp2:'Manager @ MediaGroup',     skills:['SEO','Analytics','Brand','Ads'],     sum:'Grew organic traffic by 300% and managed $2M+ ad budgets.' },
    'Sofia Reyes': { exp1:'Lead Designer @ DesignHub',       exp2:'UX Designer @ AppStudio',  skills:['Figma','Sketch','CSS','Research'],   sum:'Award-winning designer with 50+ shipped products globally.' },
    'James Park':  { exp1:'Senior PM @ StartupXYZ',          exp2:'PM @ ProductCo',           skills:['Agile','Roadmap','Jira','OKRs'],     sum:'Shipped 3 products with 1M+ users each, $50M ARR combined.' },
    'Aria Chen':   { exp1:'ML Engineer @ AI Labs',           exp2:'Data Scientist @ TechCo',  skills:['Python','TensorFlow','SQL','R'],     sum:'PhD in ML, 4 published papers, 2 patents in NLP systems.' },
    'Tom Walker':  { exp1:'Senior Engineer @ DevCorp',       exp2:'Engineer @ WebAgency',     skills:['React','Node.js','AWS','Docker'],    sum:'Full-stack developer, 7 years building scalable SaaS products.' },
  };
  const d = personData[tpl.name] || personData['Helen Hart'];

  // Rich previews with real dummy data text
  const previews = {
    classic: (
      <div style={{padding:'14px 16px',background:'white',height:'100%',overflow:'hidden'}}>
        <div style={{borderBottom:`2px solid #111`,paddingBottom:8,marginBottom:8}}>
          <div style={{fontSize:12,fontWeight:800,color:'#111',marginBottom:1}}>{tpl.name}</div>
          <div style={{fontSize:8,fontWeight:600,color:c,marginBottom:5,letterSpacing:'0.05em'}}>{tpl.role.toUpperCase()}</div>
          <div style={{display:'flex',flexWrap:'wrap',gap:'1px 6px'}}>
            {['john@email.com','+1 555 0000','San Francisco, CA'].map((t,i)=><span key={i} style={{fontSize:6.5,color:'#6B7280'}}>{t}</span>)}
          </div>
        </div>
        <div style={{fontSize:7,fontWeight:700,color:c,textTransform:'uppercase',letterSpacing:'0.08em',marginBottom:3}}>Summary</div>
        <div style={{fontSize:6.5,color:'#374151',lineHeight:1.5,marginBottom:7}}>{d.sum}</div>
        <div style={{fontSize:7,fontWeight:700,color:c,textTransform:'uppercase',letterSpacing:'0.08em',marginBottom:4}}>Experience</div>
        {[d.exp1,d.exp2].map((e,i)=><div key={i} style={{marginBottom:5}}>
          <div style={{fontSize:7.5,fontWeight:700,color:'#111'}}>{e.split('@')[0].trim()}</div>
          <div style={{fontSize:7,color:c,marginBottom:1}}>{e.split('@')[1]?.trim()} · {i===0?'2020–Present':'2018–2020'}</div>
          <div style={{fontSize:6.5,color:'#4B5563'}}>• Led key initiatives delivering measurable results</div>
        </div>)}
        <div style={{fontSize:7,fontWeight:700,color:c,textTransform:'uppercase',letterSpacing:'0.08em',marginBottom:4}}>Skills</div>
        <div style={{display:'flex',flexWrap:'wrap',gap:3}}>
          {d.skills.map((s,i)=><span key={i} style={{fontSize:6.5,padding:'2px 5px',borderRadius:9999,background:c+'18',color:c,fontWeight:600}}>{s}</span>)}
        </div>
      </div>
    ),
    PLACEHOLDER_classic: (
      <div style={{padding:'14px 16px',background:'white',height:'100%'}}>
        <div style={{borderBottom:`2px solid #111`,paddingBottom:10,marginBottom:10}}>
          <div style={{height:10,width:'60%',background:'#111',borderRadius:2,marginBottom:5}}/>
          <div style={{height:6,width:'40%',background:c,borderRadius:2,marginBottom:8}}/>
          <div style={{display:'flex',gap:6}}>{[50,40,35].map((w,i)=><div key={i} style={{height:4,width:w,background:'#D1D5DB',borderRadius:1}}/>)}</div>
        </div>
        {[1,2,3].map(i=><div key={i} style={{marginBottom:10}}>
          <div style={{height:4,width:'35%',background:c,borderRadius:1,marginBottom:4,opacity:0.7}}/>
          <div style={{height:3,width:'90%',background:'#E5E7EB',borderRadius:1,marginBottom:3}}/>
          <div style={{height:3,width:'75%',background:'#E5E7EB',borderRadius:1}}/>
        </div>)}
      </div>
    ),
    modern: (
      <div style={{display:'flex',height:'100%'}}>
        <div style={{width:'35%',background:c,padding:'14px 10px'}}>
          <div style={{height:8,width:'80%',background:'rgba(255,255,255,0.85)',borderRadius:2,marginBottom:5}}/>
          <div style={{height:5,width:'60%',background:'rgba(255,255,255,0.5)',borderRadius:1,marginBottom:12}}/>
          {[1,2,3,4].map(i=><div key={i} style={{height:4,width:'85%',background:'rgba(255,255,255,0.3)',borderRadius:1,marginBottom:5}}/>)}
        </div>
        <div style={{flex:1,padding:'14px 12px',background:'white'}}>
          {[1,2,3].map(i=><div key={i} style={{marginBottom:10}}>
            <div style={{height:4,width:'50%',background:c,borderRadius:1,marginBottom:4,opacity:0.7}}/>
            <div style={{height:3,width:'90%',background:'#E5E7EB',borderRadius:1,marginBottom:3}}/>
            <div style={{height:3,width:'70%',background:'#E5E7EB',borderRadius:1}}/>
          </div>)}
        </div>
      </div>
    ),
    infographic: (
      <div style={{display:'flex',height:'100%'}}>
        <div style={{width:'38%',background:c,padding:'14px 10px',display:'flex',flexDirection:'column',alignItems:'center'}}>
          <div style={{width:40,height:40,borderRadius:'50%',background:'rgba(255,255,255,0.25)',marginBottom:8,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,fontWeight:800,color:'white'}}>{tpl.name.charAt(0)}</div>
          <div style={{height:6,width:'80%',background:'rgba(255,255,255,0.8)',borderRadius:2,marginBottom:4}}/>
          <div style={{height:4,width:'60%',background:'rgba(255,255,255,0.5)',borderRadius:1,marginBottom:12}}/>
          {[80,65,75,55,70].map((w,i)=><div key={i} style={{width:'90%',marginBottom:6}}>
            <div style={{height:3,background:'rgba(255,255,255,0.4)',borderRadius:9999,overflow:'hidden'}}>
              <div style={{height:'100%',width:`${w}%`,background:'rgba(255,255,255,0.85)',borderRadius:9999}}/>
            </div>
          </div>)}
        </div>
        <div style={{flex:1,padding:'14px 10px',background:'white'}}>
          {[1,2,3].map(i=><div key={i} style={{marginBottom:10,display:'flex',gap:6}}>
            <div style={{width:6,height:6,borderRadius:'50%',background:c,flexShrink:0,marginTop:2}}/>
            <div style={{flex:1}}>
              <div style={{height:4,width:'70%',background:'#374151',borderRadius:1,marginBottom:3}}/>
              <div style={{height:3,width:'90%',background:'#E5E7EB',borderRadius:1}}/>
            </div>
          </div>)}
        </div>
      </div>
    ),
    professional: (
      <div style={{padding:'14px 16px',background:'white',height:'100%'}}>
        <div style={{textAlign:'center',borderBottom:'1.5px solid #111',paddingBottom:10,marginBottom:10}}>
          <div style={{height:9,width:'50%',background:'#111',borderRadius:2,margin:'0 auto 5px'}}/>
          <div style={{height:5,width:'35%',background:c,borderRadius:1,margin:'0 auto 6px'}}/>
          <div style={{display:'flex',justifyContent:'center',gap:6}}>{[40,35,30].map((w,i)=><div key={i} style={{height:3,width:w,background:'#D1D5DB',borderRadius:1}}/>)}</div>
        </div>
        {[1,2,3].map(i=><div key={i} style={{marginBottom:9}}>
          <div style={{height:3,width:'40%',background:c,borderRadius:1,marginBottom:3,opacity:0.6}}/>
          <div style={{height:1.5,width:'100%',background:c,opacity:0.2,marginBottom:4}}/>
          <div style={{height:3,width:'85%',background:'#E5E7EB',borderRadius:1,marginBottom:2}}/>
          <div style={{height:3,width:'70%',background:'#E5E7EB',borderRadius:1}}/>
        </div>)}
      </div>
    ),
    creative: (
      <div style={{background:'white',height:'100%'}}>
        <div style={{background:c,padding:'14px 16px 12px'}}>
          <div style={{height:10,width:'55%',background:'rgba(255,255,255,0.9)',borderRadius:2,marginBottom:5}}/>
          <div style={{height:5,width:'38%',background:'rgba(255,255,255,0.6)',borderRadius:1,marginBottom:8}}/>
          <div style={{display:'flex',gap:8}}>{[40,35,30].map((w,i)=><div key={i} style={{height:3,width:w,background:'rgba(255,255,255,0.4)',borderRadius:1}}/>)}</div>
        </div>
        <div style={{padding:'12px 16px'}}>
          {[1,2,3].map(i=><div key={i} style={{display:'flex',gap:8,marginBottom:10}}>
            <div style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
              <div style={{width:8,height:8,borderRadius:'50%',background:c,flexShrink:0}}/>
              <div style={{width:1.5,flex:1,background:c+'30',marginTop:2}}/>
            </div>
            <div style={{flex:1,paddingBottom:4}}>
              <div style={{height:4,width:'60%',background:'#374151',borderRadius:1,marginBottom:3}}/>
              <div style={{height:3,width:'85%',background:'#E5E7EB',borderRadius:1}}/>
            </div>
          </div>)}
        </div>
      </div>
    ),
    executive: (
      <div style={{background:'white',height:'100%'}}>
        <div style={{background:'#0F172A',padding:'14px 16px'}}>
          <div style={{height:10,width:'60%',background:'white',borderRadius:2,marginBottom:5}}/>
          <div style={{height:5,width:'40%',background:c,borderRadius:1,marginBottom:8}}/>
          <div style={{display:'flex',gap:6}}>{[40,35,30].map((w,i)=><div key={i} style={{height:3,width:w,background:'rgba(255,255,255,0.3)',borderRadius:1}}/>)}</div>
        </div>
        <div style={{padding:'12px 16px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
          {[1,2,3,4].map(i=><div key={i}>
            <div style={{height:3,width:'60%',background:c,borderRadius:1,marginBottom:3,opacity:0.6}}/>
            <div style={{height:2.5,width:'90%',background:'#E5E7EB',borderRadius:1,marginBottom:2}}/>
            <div style={{height:2.5,width:'75%',background:'#E5E7EB',borderRadius:1}}/>
          </div>)}
        </div>
      </div>
    ),
    bold: (
      <div style={{background:'white',height:'100%'}}>
        <div style={{background:`linear-gradient(135deg,${c},${c}cc)`,padding:'16px',position:'relative',overflow:'hidden'}}>
          <div style={{position:'absolute',right:-10,top:-10,width:60,height:60,borderRadius:'50%',background:'rgba(255,255,255,0.08)'}}/>
          <div style={{height:11,width:'65%',background:'rgba(255,255,255,0.95)',borderRadius:2,marginBottom:5}}/>
          <div style={{height:5,width:'45%',background:'rgba(255,255,255,0.65)',borderRadius:1}}/>
        </div>
        <div style={{padding:'12px 14px',display:'grid',gridTemplateColumns:'1fr 80px',gap:10}}>
          <div>{[1,2,3].map(i=><div key={i} style={{marginBottom:8}}>
            <div style={{height:4,width:'50%',background:c,borderRadius:1,marginBottom:3,opacity:0.7}}/>
            <div style={{height:3,width:'90%',background:'#E5E7EB',borderRadius:1}}/>
          </div>)}</div>
          <div>{[80,65,75,55].map((w,i)=><div key={i} style={{marginBottom:7}}>
            <div style={{height:3,background:'#F3F4F6',borderRadius:9999,overflow:'hidden'}}>
              <div style={{height:'100%',width:`${w}%`,background:c,borderRadius:9999}}/>
            </div>
          </div>)}</div>
        </div>
      </div>
    ),
    minimalist: (
      <div style={{padding:'16px',background:'white',height:'100%',maxWidth:300,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:12,paddingBottom:10,borderBottom:'1px solid #E5E7EB'}}>
          <div style={{height:8,width:'45%',background:'#111',borderRadius:2,margin:'0 auto 5px',fontWeight:300}}/>
          <div style={{height:4,width:'30%',background:c,borderRadius:1,margin:'0 auto 6px'}}/>
          <div style={{height:2.5,width:'65%',background:'#E5E7EB',borderRadius:1,margin:'0 auto'}}/>
        </div>
        {[1,2,3].map(i=><div key={i} style={{display:'grid',gridTemplateColumns:'45px 1fr',gap:'0 10px',marginBottom:9}}>
          <div style={{height:3,width:'100%',background:'#D1D5DB',borderRadius:1,marginTop:3}}/>
          <div>
            <div style={{height:3.5,width:'70%',background:'#374151',borderRadius:1,marginBottom:3}}/>
            <div style={{height:3,width:'90%',background:'#E5E7EB',borderRadius:1}}/>
          </div>
        </div>)}
      </div>
    ),
  };

  const preview = previews[tpl.id] || previews.classic;

  return (
    <div
      onClick={onClick}
      style={{
        position:'relative', width:isActive?280:210, flexShrink:0,
        borderRadius:16, overflow:'hidden',
        border:isActive?`3px solid ${c}`:'2px solid #E5E7EB',
        boxShadow:isActive?`0 20px 60px rgba(0,0,0,0.18)`:'0 4px 16px rgba(0,0,0,0.08)',
        cursor:'pointer',
        transition:'all 0.35s cubic-bezier(0.4,0,0.2,1)',
        transform:isActive?'scale(1.04)':'scale(0.97)',
        background:'white', zIndex:isActive?2:1,
      }}
    >
      <div style={{height:isActive?360:280,overflow:'hidden',position:'relative'}}>
        {preview}
        {isActive && (
          <div style={{position:'absolute',bottom:0,left:0,right:0,background:'linear-gradient(to top,rgba(0,0,0,0.65) 0%,transparent 100%)',padding:'40px 20px 20px',display:'flex',justifyContent:'center'}}>
            <button onClick={e=>{e.stopPropagation();onChoose?.();}}
              style={{padding:'10px 24px',fontSize:13,fontWeight:700,color:'white',border:'2px solid white',borderRadius:10,background:'rgba(255,255,255,0.15)',backdropFilter:'blur(8px)',cursor:'pointer'}}>
              Choose template
            </button>
          </div>
        )}
      </div>
      <div style={{padding:'12px 14px',background:'white',borderTop:'1px solid #F3F4F6'}}>
        <p style={{fontWeight:700,fontSize:13,color:'#111',marginBottom:2}}>{tpl.name}</p>
        <p style={{fontSize:11,color:'#6B7280'}}>{tpl.role}</p>
      </div>
    </div>
  );
}

const COMPANIES = ['Amazon','Google','Microsoft','Netflix','Meta','Apple','Spotify','Airbnb','Walmart','Disney'];
const REVIEWS = [
  { name: 'Clara Schneider', time: '4 hours ago', text: 'I used the same resume for years. With kashCVBuilder I gave it a facelift in minutes. Amazing platform!' },
  { name: 'Arthur James', time: '6 hours ago', text: "I've been writing my resume for 14 years and wish this existed in high school. Learned so much from the formatting." },
  { name: 'Emma Novak', time: '12 hours ago', text: 'Amazing service. Easy to use and navigate. Highly recommend for beginners building a resume from scratch.' },
  { name: 'Jack Salamanca', time: '18 hours ago', text: 'Great recommendations for my resume! The process was easy and efficient. Got hired within 2 weeks.' },
  { name: 'Priya Sharma', time: '1 day ago', text: 'Got my dream job interview within a week. The ATS-friendly templates are a game changer!' },
  { name: 'David Chen', time: '2 days ago', text: 'Built my entire resume in under 30 minutes. The live preview feature is incredible.' },
  { name: 'Amelie Laurent', time: '20 hours ago', text: 'So easy to use. Templates are exactly what I needed. Very professional and personalized.' },
];
const FEATURES = [
  { Icon: Clock, title: 'Time-saving solutions', desc: "Don't believe resume building takes minutes? Let us prove it while you focus on your job hunt." },
  { Icon: CheckSquare, title: 'HR-approved templates', desc: 'Templates designed with input from hiring professionals who know what works.' },
  { Icon: Check, title: 'ATS-friendly', desc: 'Beat the ATS system that screens resumes. Get noticed by employers and stand out.' },
  { Icon: Layout, title: 'Designs for every level', desc: 'Templates for your first job, a career change, or a move into leadership.' },
  { Icon: Zap, title: 'AI-powered tool', desc: 'Write faster with smart keyword guidance and targeted content suggestions.' },
  { Icon: Shield, title: 'Security first', desc: 'Keep your personal data protected with industry-standard security measures.' },
];
const STEPS = [
  { num: '01', Icon: FileText, title: 'Upload your CV or create a new one', desc: 'Use your current version or start fresh with AI-powered suggestions.' },
  { num: '02', Icon: Edit3, title: 'Enter your personal details', desc: 'Fill in your experience, skills, and education — we handle the structure.' },
  { num: '03', Icon: Layout, title: 'Choose any template you like', desc: 'Pick from 50+ styles, fonts, layouts, and colors.' },
  { num: '04', Icon: Download, title: 'Download your resume', desc: 'Save your final draft — the first step in your job search is done!' },
];
const FAQS = [
  { q: 'Is kashCVBuilder free to use?', a: 'Yes! Create and edit resumes for free. Download requires a free account.' },
  { q: 'Are the templates ATS-friendly?', a: 'All templates are designed to pass Applicant Tracking Systems used by top employers.' },
  { q: 'Can I download my resume as PDF?', a: 'Yes. Sign in and export your resume as a high-quality PDF with one click.' },
  { q: 'Should I build my resume from scratch for every job?', a: 'No — duplicate and customize your resume for each role. Fast and easy.' },
  { q: 'How do I save my resume?', a: 'Create a free account and your resumes are automatically saved to your dashboard.' },
];

// ── Translation strings for all supported languages ──────────────────────
const TRANSLATIONS = {
  English:    { hero1:'Create a', hero2:'job-winning resume', hero3:'in minutes!', heroSub:'Build a professional resume with live preview, 50+ templates, and one-click PDF export.', improve:'Improve my resume', create:'Create new resume', hiredAt:'Our customers have been hired at', reviewTitle:'as told by our users', createResume:'Create your resume', templateTitle:'Resume templates that get you noticed — and hired', templateSub:'50+ professionally designed templates, all ATS-optimized and recruiter-approved.', viewAll:'View all templates', whyTitle:'Why choose our resume builder', stepsTitle:'4 easy steps to create a resume', faqTitle:'Frequently asked questions', createMine:'Create my resume' },
  Español:    { hero1:'Crea un', hero2:'currículum ganador', hero3:'en minutos!', heroSub:'Crea un currículum profesional con vista previa en vivo, 50+ plantillas y exportación PDF.', improve:'Mejorar mi currículum', create:'Crear nuevo currículum', hiredAt:'Nuestros clientes han sido contratados en', reviewTitle:'según nuestros usuarios', createResume:'Crear tu currículum', templateTitle:'Plantillas que te hacen notar — y contratar', templateSub:'50+ plantillas diseñadas profesionalmente, optimizadas para ATS.', viewAll:'Ver todas las plantillas', whyTitle:'¿Por qué elegir nuestro creador?', stepsTitle:'4 pasos fáciles para crear un currículum', faqTitle:'Preguntas frecuentes', createMine:'Crear mi currículum' },
  Français:   { hero1:'Créez un', hero2:'CV gagnant', hero3:'en quelques minutes!', heroSub:'Créez un CV professionnel avec aperçu en direct, 50+ modèles et export PDF en un clic.', improve:'Améliorer mon CV', create:'Créer un nouveau CV', hiredAt:'Nos clients ont été embauchés chez', reviewTitle:'selon nos utilisateurs', createResume:'Créer votre CV', templateTitle:'Des modèles qui vous font remarquer — et embaucher', templateSub:'50+ modèles conçus par des professionnels, optimisés ATS.', viewAll:'Voir tous les modèles', whyTitle:'Pourquoi choisir notre créateur?', stepsTitle:'4 étapes simples pour créer un CV', faqTitle:'Questions fréquentes', createMine:'Créer mon CV' },
  Deutsch:    { hero1:'Erstellen Sie einen', hero2:'erfolgreichen Lebenslauf', hero3:'in Minuten!', heroSub:'Erstellen Sie einen professionellen Lebenslauf mit Live-Vorschau, 50+ Vorlagen und PDF-Export.', improve:'Lebenslauf verbessern', create:'Neuen Lebenslauf erstellen', hiredAt:'Unsere Kunden wurden eingestellt bei', reviewTitle:'laut unseren Nutzern', createResume:'Lebenslauf erstellen', templateTitle:'Vorlagen, die auffallen — und einstellen', templateSub:'50+ professionell gestaltete Vorlagen, ATS-optimiert.', viewAll:'Alle Vorlagen anzeigen', whyTitle:'Warum unseren Builder wählen?', stepsTitle:'4 einfache Schritte', faqTitle:'Häufige Fragen', createMine:'Meinen Lebenslauf erstellen' },
  Italiano:   { hero1:'Crea un', hero2:'curriculum vincente', hero3:'in pochi minuti!', heroSub:'Crea un curriculum professionale con anteprima live, 50+ modelli ed esportazione PDF.', improve:'Migliora il mio curriculum', create:'Crea nuovo curriculum', hiredAt:'I nostri clienti sono stati assunti da', reviewTitle:'secondo i nostri utenti', createResume:'Crea il tuo curriculum', templateTitle:'Modelli che ti fanno notare — e assumere', templateSub:'50+ modelli progettati professionalmente, ottimizzati ATS.', viewAll:'Vedi tutti i modelli', whyTitle:'Perché scegliere il nostro builder?', stepsTitle:'4 semplici passi', faqTitle:'Domande frequenti', createMine:'Crea il mio curriculum' },
  Português:  { hero1:'Crie um', hero2:'currículo vencedor', hero3:'em minutos!', heroSub:'Crie um currículo profissional com pré-visualização ao vivo, 50+ modelos e exportação PDF.', improve:'Melhorar meu currículo', create:'Criar novo currículo', hiredAt:'Nossos clientes foram contratados em', reviewTitle:'segundo nossos usuários', createResume:'Criar seu currículo', templateTitle:'Modelos que fazem você ser notado — e contratado', templateSub:'50+ modelos profissionais, otimizados para ATS.', viewAll:'Ver todos os modelos', whyTitle:'Por que escolher nosso criador?', stepsTitle:'4 passos simples', faqTitle:'Perguntas frequentes', createMine:'Criar meu currículo' },
  Polski:     { hero1:'Stwórz', hero2:'zwycięskie CV', hero3:'w minuty!', heroSub:'Stwórz profesjonalne CV z podglądem na żywo, 50+ szablonami i eksportem PDF.', improve:'Ulepsz moje CV', create:'Utwórz nowe CV', hiredAt:'Nasi klienci zostali zatrudnieni w', reviewTitle:'według naszych użytkowników', createResume:'Utwórz swoje CV', templateTitle:'Szablony, które zwracają uwagę', templateSub:'50+ profesjonalnie zaprojektowanych szablonów.', viewAll:'Zobacz wszystkie szablony', whyTitle:'Dlaczego wybrać nasz kreator?', stepsTitle:'4 proste kroki', faqTitle:'Często zadawane pytania', createMine:'Utwórz moje CV' },
  العربية:    { hero1:'أنشئ', hero2:'سيرة ذاتية رابحة', hero3:'في دقائق!', heroSub:'أنشئ سيرة ذاتية احترافية مع معاينة مباشرة و50+ قالباً وتصدير PDF.', improve:'تحسين سيرتي الذاتية', create:'إنشاء سيرة ذاتية جديدة', hiredAt:'تم توظيف عملائنا في', reviewTitle:'كما يقول مستخدمونا', createResume:'إنشاء سيرتك الذاتية', templateTitle:'قوالب تجعلك مميزاً', templateSub:'أكثر من 50 قالباً احترافياً.', viewAll:'عرض جميع القوالب', whyTitle:'لماذا تختار منشئنا؟', stepsTitle:'4 خطوات سهلة', faqTitle:'الأسئلة الشائعة', createMine:'إنشاء سيرتي' },
  हिन्दी:     { hero1:'बनाएं एक', hero2:'जॉब-विनिंग रिज्यूमे', hero3:'मिनटों में!', heroSub:'लाइव प्रीव्यू, 50+ टेम्पलेट और PDF एक्सपोर्ट के साथ प्रोफेशनल रिज्यूमे बनाएं।', improve:'मेरा रिज्यूमे सुधारें', create:'नया रिज्यूमे बनाएं', hiredAt:'हमारे ग्राहकों को यहाँ नौकरी मिली', reviewTitle:'हमारे उपयोगकर्ताओं के अनुसार', createResume:'अपना रिज्यूमे बनाएं', templateTitle:'टेम्पलेट जो आपको नोटिस दिलाएं', templateSub:'50+ प्रोफेशनल टेम्पलेट।', viewAll:'सभी टेम्पलेट देखें', whyTitle:'हमें क्यों चुनें?', stepsTitle:'4 आसान कदम', faqTitle:'अक्सर पूछे जाने वाले प्रश्न', createMine:'मेरा रिज्यूमे बनाएं' },
  中文:       { hero1:'创建一份', hero2:'求职成功的简历', hero3:'只需几分钟！', heroSub:'使用实时预览、50+模板和一键PDF导出创建专业简历。', improve:'改进我的简历', create:'创建新简历', hiredAt:'我们的客户已被以下公司录用', reviewTitle:'用户评价', createResume:'创建您的简历', templateTitle:'让您脱颖而出的简历模板', templateSub:'50+专业设计模板，ATS优化。', viewAll:'查看所有模板', whyTitle:'为什么选择我们？', stepsTitle:'4个简单步骤', faqTitle:'常见问题', createMine:'创建我的简历' },
  日本語:     { hero1:'作成しよう', hero2:'採用される履歴書を', hero3:'数分で！', heroSub:'ライブプレビュー、50以上のテンプレート、ワンクリックPDFエクスポートで履歴書を作成。', improve:'履歴書を改善する', create:'新しい履歴書を作成', hiredAt:'お客様が採用された企業', reviewTitle:'ユーザーの声', createResume:'履歴書を作成する', templateTitle:'注目される履歴書テンプレート', templateSub:'50以上のプロデザインテンプレート。', viewAll:'全テンプレートを見る', whyTitle:'なぜ私たちを選ぶ？', stepsTitle:'4つの簡単なステップ', faqTitle:'よくある質問', createMine:'履歴書を作成する' },
  Türkçe:     { hero1:'Oluşturun', hero2:'iş kazandıran özgeçmiş', hero3:'dakikalar içinde!', heroSub:'Canlı önizleme, 50+ şablon ve tek tıkla PDF dışa aktarma ile profesyonel özgeçmiş oluşturun.', improve:'Özgeçmişimi geliştir', create:'Yeni özgeçmiş oluştur', hiredAt:'Müşterilerimiz şu şirketlere işe alındı', reviewTitle:'kullanıcılarımıza göre', createResume:'Özgeçmişinizi oluşturun', templateTitle:'Fark yaratan özgeçmiş şablonları', templateSub:'50+ profesyonel şablon.', viewAll:'Tüm şablonları gör', whyTitle:'Neden bizi seçmelisiniz?', stepsTitle:'4 kolay adım', faqTitle:'Sık sorulan sorular', createMine:'Özgeçmişimi oluştur' },
};

// Get translation for current language (fallback to English)
function t(lang, key) {
  return (TRANSLATIONS[lang] || TRANSLATIONS['English'])[key] || TRANSLATIONS['English'][key] || key;
}

function Stars() {
  return <div style={{display:'flex',gap:2}}>{[1,2,3,4,5].map(i=><Star key={i} size={14} fill="#00B67A" stroke="none"/>)}</div>;
}

export default function LandingPage() {
  usePageTitle('kashCVBuilder - Create a Job-Winning Resume');
  const navigate = useNavigate();
  const { user, logOut } = useAuth();
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [hoveredSlide, setHoveredSlide] = useState(null);
  const [activeDot, setActiveDot] = useState(0);
  const [sliderColor, setSliderColor] = useState(SLIDER_TEMPLATES[0].color);
  const [lang, setLang] = useState('English');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const reviewsRef = useRef(null);
  const sliderRef = useRef(null);
  const autoRef = useRef(null);
  const topRef = useRef(null);

  const go = (p) => navigate(p);
  const scrollR = (d) => { if(reviewsRef.current) reviewsRef.current.scrollBy({left:d*300,behavior:'smooth'}); };
  const scrollToTop = () => { topRef.current?.scrollIntoView({ behavior: 'smooth' }); };

  const goToSlide = (i) => {
    setActiveSlide(i);
    setSliderColor(SLIDER_TEMPLATES[i].color);
  };

  const prevSlide = () => goToSlide(activeSlide === 0 ? SLIDER_TEMPLATES.length - 1 : activeSlide - 1);
  const nextSlide = () => goToSlide((activeSlide + 1) % SLIDER_TEMPLATES.length);

  // Auto-scroll every 3 seconds
  useEffect(() => {
    autoRef.current = setInterval(() => {
      setActiveSlide(p => {
        const next = (p + 1) % SLIDER_TEMPLATES.length;
        setSliderColor(SLIDER_TEMPLATES[next].color);
        return next;
      });
    }, 3000);
    return () => clearInterval(autoRef.current);
  }, []);

  // Pause auto-scroll on hover
  const pauseAuto = () => clearInterval(autoRef.current);
  const resumeAuto = () => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setActiveSlide(p => {
        const next = (p + 1) % SLIDER_TEMPLATES.length;
        setSliderColor(SLIDER_TEMPLATES[next].color);
        return next;
      });
    }, 3000);
  };

  // Scroll slider to keep active card centered
  useEffect(() => {
    if (!sliderRef.current) return;
    const cards = sliderRef.current.querySelectorAll('[data-slide]');
    if (cards[activeSlide]) {
      cards[activeSlide].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeSlide]);

  // Color dot click → change template + color
  const handleDotClick = (dot, i) => {
    setActiveDot(i);
    const tplIdx = SLIDER_TEMPLATES.findIndex(t => t.id === dot.templateId);
    if (tplIdx !== -1) goToSlide(tplIdx);
    else setSliderColor(dot.color);
  };

  return (
    <div ref={topRef} style={{fontFamily:"'Inter',sans-serif",background:'#F5F6FA',minHeight:'100vh'}}>

      {/* NAV */}
      <header style={{background:'white',borderBottom:'1px solid #E5E7EB',position:'sticky',top:0,zIndex:50,boxShadow:'0 1px 3px rgba(0,0,0,0.06)'}}>
        <div style={{maxWidth:1200,margin:'0 auto',padding:'0 24px',height:60,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <Brand size="md" linkTo="/" onClick={scrollToTop} />
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            {user ? (
              <>
                <button onClick={()=>go('/dashboard')} style={{padding:'8px 16px',fontSize:14,fontWeight:600,color:'#2563EB',border:'1px solid #BFDBFE',borderRadius:10,background:'white',cursor:'pointer'}}>Dashboard</button>
                <button onClick={logOut} style={{padding:'8px 16px',fontSize:14,fontWeight:500,color:'#6B7280',border:'none',background:'none',cursor:'pointer'}}>Sign Out</button>
              </>
            ) : (
              <>
                <button onClick={()=>go('/templates')} style={{padding:'8px 16px',fontSize:14,fontWeight:600,color:'#374151',border:'1px solid #E5E7EB',borderRadius:10,background:'white',cursor:'pointer'}}>Log in</button>
                <button onClick={()=>go('/templates')} style={{padding:'10px 20px',fontSize:14,fontWeight:700,color:'white',border:'none',borderRadius:10,background:'linear-gradient(135deg,#2563EB,#1E3A8A)',cursor:'pointer',boxShadow:'0 4px 14px rgba(37,99,235,0.4)'}}>✏️ Build my resume</button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* HERO */}
      <section style={{background:'white',padding:'80px 24px 60px',textAlign:'center'}}>
        <div style={{maxWidth:700,margin:'0 auto'}}>
          <div style={{display:'inline-flex',alignItems:'center',gap:6,padding:'6px 14px',borderRadius:9999,background:'#EFF6FF',border:'1px solid #BFDBFE',fontSize:12,fontWeight:600,color:'#2563EB',marginBottom:24}}>
            <Star size={12} fill="#2563EB" stroke="none"/> 50+ Professional Templates
          </div>
          <h1 style={{fontSize:'clamp(2rem,5vw,3.5rem)',fontWeight:900,color:'#111',lineHeight:1.15,marginBottom:24}}>
            {t(lang,'hero1')} <span style={{color:'#2563EB'}}>{t(lang,'hero2')}<br/></span> {t(lang,'hero3')}
          </h1>
          <p style={{fontSize:18,color:'#6B7280',marginBottom:40,lineHeight:1.6}}>
            {t(lang,'heroSub')}
          </p>
          <div style={{display:'flex',gap:16,justifyContent:'center',flexWrap:'wrap'}}>
            <button onClick={()=>go('/upload')} style={{padding:'14px 32px',fontSize:15,fontWeight:700,color:'#374151',border:'2px solid #E5E7EB',borderRadius:12,background:'white',cursor:'pointer',transition:'all .2s'}}>
              📤 {t(lang,'improve')}
            </button>
            <button onClick={()=>go('/templates')} style={{padding:'14px 32px',fontSize:15,fontWeight:700,color:'white',border:'none',borderRadius:12,background:'linear-gradient(135deg,#2563EB,#1E3A8A)',cursor:'pointer',boxShadow:'0 8px 30px rgba(37,99,235,0.4)'}}>
              ✏️ {t(lang,'create')}
            </button>
          </div>
        </div>
        <div style={{marginTop:60}}>
          <p style={{fontSize:13,color:'#9CA3AF',marginBottom:20,fontWeight:500}}>{t(lang,'hiredAt')}<sup>2</sup></p>
          <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'12px 32px',maxWidth:800,margin:'0 auto'}}>
            {COMPANIES.map(c=><span key={c} style={{fontSize:16,fontWeight:900,color:'#374151',letterSpacing:'-0.02em'}}>{c}</span>)}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section style={{padding:'64px 24px',background:'#F5F6FA'}}>
        <div style={{maxWidth:1200,margin:'0 auto'}}>
          <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:32,flexWrap:'wrap',gap:16}}>
            <div>
              <h2 style={{fontSize:'clamp(1.5rem,3vw,2.25rem)',fontWeight:900,color:'#111',marginBottom:8}}>kashCVBuilder, as told by our users</h2>
              <div style={{display:'flex',alignItems:'center',gap:12}}>
                <div style={{display:'flex',alignItems:'center',gap:6}}>
                  <Star size={18} fill="#00B67A" stroke="none"/>
                  <span style={{fontWeight:700,color:'#111'}}>Trustpilot</span>
                </div>
                <span style={{color:'#D1D5DB'}}>|</span>
                <span style={{fontWeight:700,color:'#374151'}}>Excellent</span>
                <Stars/>
              </div>
            </div>
            <div style={{display:'flex',gap:8}}>
              <button onClick={()=>scrollR(-1)} style={{width:40,height:40,borderRadius:'50%',border:'1px solid #E5E7EB',background:'white',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 1px 3px rgba(0,0,0,0.08)'}}>
                <ChevronLeft size={18} color="#374151"/>
              </button>
              <button onClick={()=>scrollR(1)} style={{width:40,height:40,borderRadius:'50%',border:'1px solid #E5E7EB',background:'white',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 1px 3px rgba(0,0,0,0.08)'}}>
                <ChevronRight size={18} color="#374151"/>
              </button>
            </div>
          </div>
          <div ref={reviewsRef} style={{display:'flex',gap:16,overflowX:'auto',paddingBottom:16,scrollbarWidth:'none',msOverflowStyle:'none'}}>
            {REVIEWS.map((r,i)=>(
              <div key={i} style={{minWidth:260,maxWidth:280,background:'white',borderRadius:16,padding:20,border:'1px solid #F3F4F6',boxShadow:'0 1px 3px rgba(0,0,0,0.06)',flexShrink:0}}>
                <div style={{marginBottom:8}}>
                  <p style={{fontWeight:700,fontSize:14,color:'#111',marginBottom:4}}>{r.name}</p>
                  <Stars/>
                </div>
                <p style={{fontSize:13,color:'#4B5563',lineHeight:1.6,marginBottom:12}}>"{r.text}"</p>
                <p style={{fontSize:11,color:'#9CA3AF'}}>{r.time}</p>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center',marginTop:32}}>
            <button onClick={()=>go('/templates')} style={{padding:'14px 36px',fontSize:15,fontWeight:700,color:'white',border:'none',borderRadius:12,background:'linear-gradient(135deg,#2563EB,#1E3A8A)',cursor:'pointer',boxShadow:'0 8px 24px rgba(37,99,235,0.35)'}}>
              Create your resume
            </button>
          </div>
        </div>
      </section>

      {/* TEMPLATE SLIDER */}
      <section style={{padding:'72px 0',background:'white',overflow:'hidden',transition:'background 0.5s'}}>
        <div style={{maxWidth:1200,margin:'0 auto',paddingLeft:24,paddingRight:24}}>
          <h2 style={{fontSize:'clamp(1.75rem,3.5vw,2.5rem)',fontWeight:900,color:'#111',textAlign:'center',lineHeight:1.2,marginBottom:12}}>
            Resume templates that get you<br/>noticed — and hired
          </h2>
          <p style={{textAlign:'center',color:'#6B7280',fontSize:15,marginBottom:48}}>
            50+ professionally designed templates, all ATS-optimized and recruiter-approved.
          </p>
        </div>

        {/* Slider track */}
        <div
          style={{position:'relative'}}
          onMouseEnter={pauseAuto}
          onMouseLeave={resumeAuto}
        >
          {/* Left arrow */}
          <button onClick={prevSlide} style={{position:'absolute',left:16,top:'45%',transform:'translateY(-50%)',zIndex:10,width:44,height:44,borderRadius:'50%',background:'white',border:'1px solid #E5E7EB',boxShadow:'0 4px 16px rgba(0,0,0,0.12)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
            <ChevronLeft size={20} color="#374151"/>
          </button>

          {/* Cards */}
          <div ref={sliderRef} style={{display:'flex',gap:16,alignItems:'center',overflowX:'auto',scrollbarWidth:'none',msOverflowStyle:'none',padding:'24px 80px',scrollSnapType:'x mandatory'}} onMouseEnter={pauseAuto} onMouseLeave={resumeAuto}>
            {SLIDER_TEMPLATES.map((tpl, i) => (
              <div key={tpl.id} data-slide={i} style={{scrollSnapAlign:'center'}}>
                <TemplateSlideCard
                  tpl={{ ...tpl, color: activeSlide === i ? sliderColor : tpl.color }}
                  isActive={activeSlide === i}
                  isHovered={hoveredSlide === i && activeSlide !== i}
                  onClick={() => { pauseAuto(); goToSlide(i); }}
                  onChoose={() => go('/templates')}
                  onMouseEnter={() => setHoveredSlide(i)}
                  onMouseLeave={() => setHoveredSlide(null)}
                />
              </div>
            ))}
          </div>

          {/* Right arrow */}
          <button onClick={nextSlide} style={{position:'absolute',right:16,top:'45%',transform:'translateY(-50%)',zIndex:10,width:44,height:44,borderRadius:'50%',background:'white',border:'1px solid #E5E7EB',boxShadow:'0 4px 16px rgba(0,0,0,0.12)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}>
            <ChevronRight size={20} color="#374151"/>
          </button>
        </div>

        {/* Color dots + View all */}
        <div style={{maxWidth:1200,margin:'32px auto 0',paddingLeft:24,paddingRight:24,display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:16}}>
          <div style={{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap'}}>
            {COLOR_DOTS.map((dot, i) => (
              <button
                key={i}
                onClick={() => handleDotClick(dot, i)}
                title={dot.name}
                style={{
                  width: activeDot === i ? 30 : 24,
                  height: activeDot === i ? 30 : 24,
                  borderRadius:'50%',
                  background: dot.color,
                  border: activeDot === i ? '3px solid white' : '2px solid white',
                  boxShadow: activeDot === i ? `0 0 0 2.5px ${dot.color}, 0 4px 12px ${dot.color}55` : '0 1px 4px rgba(0,0,0,0.18)',
                  cursor:'pointer',
                  transition:'all 0.25s cubic-bezier(0.4,0,0.2,1)',
                  flexShrink:0,
                  transform: activeDot === i ? 'scale(1.15)' : 'scale(1)',
                }}
              />
            ))}
          </div>
          <button onClick={() => go('/templates')} style={{display:'inline-flex',alignItems:'center',gap:6,fontSize:14,fontWeight:700,color:'#2563EB',background:'none',border:'none',cursor:'pointer',padding:'8px 0'}}>
            View all templates <ArrowRight size={16}/>
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{padding:'64px 24px',background:'white'}}>
        <div style={{maxWidth:1100,margin:'0 auto'}}>
          <h2 style={{fontSize:'clamp(1.5rem,3vw,2.25rem)',fontWeight:900,color:'#111',textAlign:'center',marginBottom:48}}>Why choose our resume builder</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:20}}>
            {FEATURES.map((f,i)=>(
              <div key={i} style={{background:'#F9FAFB',borderRadius:16,padding:24,border:'1px solid #F3F4F6',transition:'box-shadow .2s'}}>
                <div style={{width:48,height:48,borderRadius:12,background:'#EFF6FF',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:16}}>
                  <f.Icon size={22} color="#2563EB"/>
                </div>
                <h3 style={{fontWeight:700,fontSize:15,color:'#111',marginBottom:8}}>{f.title}</h3>
                <p style={{fontSize:13,color:'#6B7280',lineHeight:1.6}}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 STEPS */}
      <section style={{padding:'64px 24px',background:'#F5F6FA'}}>
        <div style={{maxWidth:1100,margin:'0 auto'}}>
          <h2 style={{fontSize:'clamp(1.5rem,3vw,2.25rem)',fontWeight:900,color:'#111',textAlign:'center',marginBottom:56}}>4 easy steps to create a resume</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:32}}>
            {STEPS.map((s,i)=>(
              <div key={i} style={{textAlign:'center'}}>
                <div style={{width:72,height:72,borderRadius:18,background:'linear-gradient(135deg,#2563EB,#1E3A8A)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px',boxShadow:'0 8px 24px rgba(37,99,235,0.35)'}}>
                  <s.Icon size={28} color="white"/>
                </div>
                <div style={{fontSize:72,fontWeight:900,color:'#E5E7EB',lineHeight:1,marginBottom:8,userSelect:'none'}}>{s.num}</div>
                <h3 style={{fontWeight:700,fontSize:15,color:'#111',marginBottom:8,lineHeight:1.4}}>{s.title}</h3>
                <p style={{fontSize:13,color:'#6B7280',lineHeight:1.6}}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center',marginTop:48}}>
            <button onClick={()=>go('/templates')} style={{padding:'14px 36px',fontSize:15,fontWeight:700,color:'white',border:'none',borderRadius:12,background:'linear-gradient(135deg,#2563EB,#1E3A8A)',cursor:'pointer',boxShadow:'0 8px 24px rgba(37,99,235,0.35)'}}>
              Create my resume
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{padding:'64px 24px',background:'white'}}>
        <div style={{maxWidth:720,margin:'0 auto'}}>
          <h2 style={{fontSize:'clamp(1.5rem,3vw,2.25rem)',fontWeight:900,color:'#111',textAlign:'center',marginBottom:40}}>Frequently asked questions</h2>
          <div style={{display:'flex',flexDirection:'column',gap:12}}>
            {FAQS.map((f,i)=>(
              <div key={i} style={{background:'#F9FAFB',borderRadius:14,border:'1px solid #F3F4F6',overflow:'hidden'}}>
                <button onClick={()=>setOpenFaq(openFaq===i?null:i)} style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'16px 20px',background:'none',border:'none',cursor:'pointer',textAlign:'left'}}>
                  <span style={{fontWeight:600,fontSize:14,color:'#111'}}>{f.q}</span>
                  <ChevronDown size={18} color="#6B7280" style={{transform:openFaq===i?'rotate(180deg)':'none',transition:'transform .2s',flexShrink:0}}/>
                </button>
                {openFaq===i && <div style={{padding:'0 20px 16px'}}><p style={{fontSize:13,color:'#6B7280',lineHeight:1.6}}>{f.a}</p></div>}
              </div>
            ))}
          </div>
          <div style={{textAlign:'center',marginTop:40}}>
            <button onClick={()=>go('/templates')} style={{padding:'14px 36px',fontSize:15,fontWeight:700,color:'white',border:'none',borderRadius:12,background:'linear-gradient(135deg,#2563EB,#1E3A8A)',cursor:'pointer',boxShadow:'0 8px 24px rgba(37,99,235,0.35)',display:'inline-flex',alignItems:'center',gap:8}}>
              Create my resume <ArrowRight size={16}/>
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{background:'#1E2A4A',color:'white',padding:'48px 24px 32px'}}>
        <div style={{maxWidth:1100,margin:'0 auto'}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:32,marginBottom:40}}>
            <div>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:12}}>
                <button onClick={()=>go('/')} style={{display:'flex',alignItems:'center',gap:8,background:'none',border:'none',cursor:'pointer',padding:0}}>
                  <div style={{width:32,height:32,borderRadius:8,background:'linear-gradient(135deg,#2563EB,#1E3A8A)',display:'flex',alignItems:'center',justifyContent:'center'}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 4v16M6 12l8-8M6 12l8 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span style={{fontWeight:800,fontSize:15,color:'white'}}>kash<span style={{color:'#60A5FA'}}>CV</span>Builder</span>
                </button>
              </div>
              <p style={{fontSize:12,color:'#94A3B8',lineHeight:1.6}}>© 2025 kashCVBuilder.<br/>All rights reserved.</p>
            </div>
            {[
              {title:'Product', links:[{l:'Resume Builder',p:'/editor'},{l:'Templates',p:'/templates'},{l:'Dashboard',p:'/dashboard'}]},
              {title:'Company', links:[{l:'Contact Us',p:'/contact'},{l:'About Us',p:'/about'},{l:'Blog',p:'/'}]},
              {title:'Legal',   links:[{l:'Terms & Conditions',p:'/'},{l:'Privacy Policy',p:'/'},{l:'Cookie Policy',p:'/'}]},
            ].map(col=>(
              <div key={col.title}>
                <h4 style={{fontWeight:700,fontSize:13,color:'#CBD5E1',marginBottom:16}}>{col.title}</h4>
                <ul style={{listStyle:'none',padding:0,margin:0,display:'flex',flexDirection:'column',gap:10}}>
                  {col.links.map(({l,p})=>(
                    <li key={l}>
                      <button onClick={()=>go(p)} style={{background:'none',border:'none',color:'#94A3B8',fontSize:13,cursor:'pointer',padding:0,textAlign:'left',transition:'color .15s'}}
                        onMouseEnter={e=>e.target.style.color='#E2E8F0'}
                        onMouseLeave={e=>e.target.style.color='#94A3B8'}>
                        {l}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{borderTop:'1px solid #334155',paddingTop:24,display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12}}>
            <p style={{fontSize:12,color:'#64748B'}}>© 2025 kashCVBuilder. All rights reserved.</p>

            {/* Language dropdown */}
            <div style={{position:'relative'}}>
              <button
                onClick={()=>setShowLangMenu(p=>!p)}
                style={{display:'flex',alignItems:'center',gap:6,fontSize:13,fontWeight:600,color:'#60A5FA',background:'none',border:'none',cursor:'pointer',padding:'4px 8px',borderRadius:8}}
              >
                🌐 {lang} <ChevronDown size={14} style={{transform:showLangMenu?'rotate(180deg)':'none',transition:'transform .2s'}}/>
              </button>
              {showLangMenu && (
                <div style={{
                  position:'absolute',bottom:'calc(100% + 8px)',right:0,
                  background:'#1E2A4A',border:'1px solid #334155',
                  borderRadius:12,padding:'8px 0',
                  maxHeight:280,overflowY:'auto',
                  width:180,zIndex:100,
                  boxShadow:'0 -8px 32px rgba(0,0,0,0.4)',
                  scrollbarWidth:'thin',scrollbarColor:'#334155 transparent',
                }}>
                  {LANGUAGES.map(l=>(
                    <button key={l} onClick={()=>{
                      setLang(l);
                      setShowLangMenu(false);
                      // Prevent scroll jump — keep current scroll position
                    }}
                      style={{
                        display:'block',width:'100%',textAlign:'left',
                        padding:'8px 16px',fontSize:13,
                        color: l===lang ? '#60A5FA' : '#CBD5E1',
                        fontWeight: l===lang ? 700 : 400,
                        background: l===lang ? 'rgba(96,165,250,0.1)' : 'none',
                        border:'none',cursor:'pointer',transition:'background .15s',
                      }}
                      onMouseEnter={e=>e.target.style.background='rgba(255,255,255,0.06)'}
                      onMouseLeave={e=>e.target.style.background=l===lang?'rgba(96,165,250,0.1)':'none'}
                    >{l}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
