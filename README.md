# ResumeForge — Professional Resume Builder

A modern, full-stack React resume builder with Supabase backend, inspired by platforms like ResumeLeader.

## ✨ Features

### Template Selection
- **5 professional templates**: Classic, Modern, Minimalist, Creative, Professional
- **Category filters**: Simple, Professional, Modern, ATS, Two-column
- **Search functionality**: Find templates by name or description
- **Live preview cards**: Mini CSS-rendered previews (no images needed)
- **Visual selection**: Selected template highlighted with accent color ring

### Resume Editor
- **Split-screen layout**: Form inputs (left) + live preview (right)
- **Real-time updates**: Changes instantly reflect in preview
- **Two-panel interface**:
  - **Content tab**: Personal info, experience, education, skills, interests
  - **Design tab**: Template switcher, color themes, font selector
- **Dynamic sections**: Add/remove experience and education entries

### Customization
- **8 color themes**: Indigo, Ocean, Emerald, Rose, Amber, Violet, Cyan, Slate
- **5 font options**: Inter, Merriweather, Roboto Mono, Georgia, System UI
- **Template switching**: Change templates without losing data
- **CSS variables**: Live color theme updates via CSS custom properties

### Authentication & Backend
- **Guest mode**: Create resumes without login (localStorage)
- **Auth-gated download**: PDF export requires sign-in/sign-up
- **Supabase auth**: Email/password + Google OAuth
- **Data migration**: Guest resumes auto-save to account on first login
- **User dashboard**: View, edit, delete all saved resumes

### Download & Export
- **PDF generation**: High-quality PDF export via `react-to-print`
- **Auth protection**: Download button triggers login modal for guests
- **Auto-download**: After login, PDF generates automatically

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create project at [supabase.com](https://supabase.com)
2. Run SQL from `supabase-setup.sql` in Supabase SQL Editor
3. Enable **Email/Password** auth in Authentication → Providers
4. (Optional) Enable **Google OAuth** in Authentication → Providers

### 3. Configure Environment

Create `.env` file:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

Get credentials from: Supabase Dashboard → Settings → API

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 📁 Project Structure

```
src/
├── components/
│   ├── editor/
│   │   ├── Customizer.jsx      # Template/color/font selector
│   │   ├── FormSection.jsx     # Resume form inputs
│   │   └── Preview.jsx         # Live resume preview
│   ├── templates/
│   │   └── TemplateCard.jsx    # Template selection card
│   └── ui/
│       └── AuthModal.jsx       # Sign in/up modal
├── context/
│   ├── AuthContext.jsx         # Supabase auth provider
│   └── ResumeContext.jsx       # Resume state management
├── data/
│   └── templates.js            # Template/color/font definitions
├── pages/
│   ├── TemplatesPage.jsx       # Template selection page
│   ├── EditorPage.jsx          # Resume editor
│   └── DashboardPage.jsx       # User dashboard
├── services/
│   └── resumeService.js        # Supabase CRUD operations
├── App.jsx                     # React Router setup
├── main.jsx                    # App entry point
├── index.css                   # Global styles + templates
└── supabase.js                 # Supabase client config
```

---

## 🎨 Templates

### 1. Classic
- Traditional single-column layout
- Clean typography, ATS-friendly
- Border-bottom section dividers

### 2. Modern
- Two-column design with dark sidebar
- Contact info + skills in sidebar
- Experience + education in main column

### 3. Minimalist
- Centered layout with ample whitespace
- Uppercase section titles
- Grid-based experience/education

### 4. Creative
- Monospace font with timeline dots
- Dashed borders, pink accent
- Bold, expressive design

### 5. Professional
- Serif typeface (Merriweather)
- Centered header, formal style
- Ideal for traditional industries

---

## 🎨 Color Themes

All templates support 8 color themes via CSS variables:

- **Indigo** (#4F46E5)
- **Ocean** (#2563EB)
- **Emerald** (#059669)
- **Rose** (#E11D48)
- **Amber** (#D97706)
- **Violet** (#7C3AED)
- **Cyan** (#0891B2)
- **Slate** (#334155)

Colors apply to:
- Section titles
- Job titles / degrees
- Skill tags
- Template accents

---

## 🔐 Authentication Flow

### Guest User
1. Visit `/templates` → select template
2. Navigate to `/editor` → fill resume
3. Click "Export PDF" → auth modal appears
4. Sign up/in → resume saves to account + PDF downloads

### Authenticated User
1. Sign in → redirected to `/dashboard`
2. View all saved resumes
3. Click "New Resume" → `/templates` → `/editor`
4. Click "Save" → resume syncs to Supabase
5. Click "Export PDF" → instant download (no modal)

---

## 🗄️ Database Schema

```sql
create table resumes (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users(id) on delete cascade not null,
  title       text not null default 'Untitled Resume',
  template    text not null default 'classic',
  color_theme text not null default 'indigo',
  content     jsonb not null default '{}',
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

alter table resumes enable row level security;

create policy "Users manage own resumes"
  on resumes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS
- **Routing**: React Router v6
- **Auth**: Supabase Authentication
- **Database**: Supabase (PostgreSQL)
- **PDF Export**: react-to-print
- **Icons**: lucide-react
- **State**: React Context API

---

## 🎯 Key Features Explained

### Real-Time Preview
- `ResumeContext` holds resume data
- `FormSection` updates context on input change
- `Preview` component re-renders automatically
- No manual "refresh" needed

### Template Switching
- Templates are pure CSS classes (`.template-classic`, `.template-modern`, etc.)
- Switching template = changing className on preview div
- All data preserved during switch

### Color Theme System
- CSS variables (`--resume-primary`, `--resume-accent`, `--resume-light`)
- Set via `document.documentElement.style.setProperty()`
- All templates read from same variables
- Instant visual updates

### Guest Data Migration
- Guest resumes stored in `localStorage`
- On first login, `ResumeContext` checks for guest data
- If found, calls `saveResume()` to persist to Supabase
- Clears `localStorage` after successful save

---

## 🐛 Troubleshooting

### Buttons not working
- **Fixed**: All event handlers properly wired
- **Fixed**: No z-index stacking issues (modals at root level)
- **Fixed**: Click-away overlays don't block UI

### Template selection not applying
- **Fixed**: `setTemplate()` updates context immediately
- **Fixed**: Preview reads `template` from context
- **Fixed**: Visual highlight shows selected template

### Colors not changing
- **Fixed**: `setColorTheme()` triggers `useEffect` that updates CSS variables
- **Fixed**: All templates use `var(--resume-primary)` in CSS

### Auth modal not appearing
- **Fixed**: Modal rendered at root level with `z-index: 9999`
- **Fixed**: Backdrop click closes modal
- **Fixed**: Form submission calls Supabase auth

---

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
```

Output in `dist/` folder.

### Deploy to Vercel/Netlify

1. Push code to GitHub
2. Connect repo to Vercel/Netlify
3. Add environment variables:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```
4. Deploy

---

## 🎓 Learning Resources

- [React Router Docs](https://reactrouter.com/)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [react-to-print](https://github.com/gregnb/react-to-print)

---

## 📝 License

MIT

---

**Built with ❤️ using React + Supabase**
#   - c v f o r g e  
 