# Resume Builder - Complete Setup Guide

## 🎯 Overview

This is a full-stack React Resume Builder with:
- **Guest access**: Anyone can create/edit resumes without logging in
- **Auth-gated downloads**: PDF export requires sign-in/sign-up
- **Firebase backend**: Authentication + Firestore database
- **User dashboard**: View, edit, delete all saved resumes
- **5 templates + 8 color themes**: Live preview updates
- **Auto-save**: Guest data migrates to account on first login

---

## 🐛 Fixed Frontend Issues

### Problem: Buttons not responding, dropdowns not working
**Root cause**: The click-away overlay for dropdowns had `z-index: 40` but was rendered inside the scrollable editor panel, causing it to sit behind the toolbar (`z-20`) and intercept all clicks.

**Solution**:
1. Moved overlay to portal-level with `z-[50]` (above toolbar)
2. Set dropdown panels to `z-[60]` (above overlay)
3. Set auth modal to `z-[100]` (top layer)

### Problem: Template/color selection not working
**Solution**: Fixed z-index stacking + ensured click handlers are properly wired.

---

## 📁 Project Structure

```
cv-builder/
├── src/
│   ├── components/
│   │   └── Dashboard.jsx          # User dashboard (resume list)
│   ├── context/
│   │   └── AuthContext.jsx        # Firebase auth provider
│   ├── services/
│   │   └── resumeService.js       # Firestore CRUD operations
│   ├── firebase.js                # Firebase config
│   ├── App.jsx                    # Main app (editor + routing)
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Tailwind + templates
├── .env                           # Firebase credentials (DO NOT COMMIT)
├── .gitignore
├── package.json
└── SETUP.md                       # This file
```

---

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **Add project** → Name it (e.g., "resume-builder")
3. Disable Google Analytics (optional)
4. Click **Create project**

### 3. Enable Authentication

1. In Firebase Console → **Authentication** → **Get started**
2. Enable **Email/Password** provider
3. Enable **Google** provider (optional but recommended)
   - Add your email as test user

### 4. Create Firestore Database

1. In Firebase Console → **Firestore Database** → **Create database**
2. Choose **Start in production mode**
3. Select a location (e.g., `us-central1`)
4. Click **Enable**

### 5. Set Firestore Rules

Go to **Firestore Database** → **Rules** tab, paste this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /resumes/{resumeId} {
      // Users can only read/write their own resumes
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

Click **Publish**.

### 6. Get Firebase Config

1. In Firebase Console → **Project Settings** (gear icon)
2. Scroll to **Your apps** → Click **Web** icon (`</>`)
3. Register app (nickname: "resume-builder-web")
4. Copy the `firebaseConfig` object

### 7. Configure Environment Variables

Open `.env` file and replace placeholders with your Firebase config:

```env
VITE_FIREBASE_API_KEY=AIzaSyC...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

**Important**: Never commit `.env` to Git (already in `.gitignore`).

### 8. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 🎨 Features

### Guest Mode
- Create/edit resumes without account
- Data saved to `localStorage`
- On first login, guest data auto-migrates to Firestore

### Authenticated Mode
- **Dashboard**: View all saved resumes
- **Save button**: Sync resume to Firestore
- **Edit/Download**: Load any resume from dashboard
- **Delete**: Remove resumes from account

### Templates
1. **Classic**: Traditional single-column
2. **Modern**: Two-column with sidebar
3. **Minimalist**: Clean centered layout
4. **Creative**: Bold with timeline dots
5. **Professional**: Serif font, formal

### Color Themes
8 themes (Indigo, Ocean, Emerald, Rose, Amber, Violet, Cyan, Slate) — live preview updates via CSS variables.

---

## 🔐 Authentication Flow

### Sign Up
1. User fills form (name, email, password)
2. Firebase creates account
3. `updateProfile()` sets display name
4. Guest data (if exists) migrates to Firestore
5. Redirects to dashboard

### Sign In
1. User enters email/password
2. Firebase authenticates
3. Guest data migrates (if exists)
4. If triggered from "Download" button, auto-downloads PDF after login

### Google Sign-In
- One-click OAuth flow
- Same migration logic applies

---

## 📦 Deployment

### Frontend (Vercel/Netlify)

1. Push code to GitHub
2. Connect repo to Vercel/Netlify
3. Add environment variables in dashboard:
   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```
4. Deploy

### Firebase (already deployed)
- Authentication and Firestore are serverless
- No backend deployment needed

---

## 🧪 Testing

### Test Guest Flow
1. Open app (not logged in)
2. Create a resume
3. Try to download → auth modal appears
4. Sign up → resume saves to account
5. Check dashboard → resume appears

### Test Authenticated Flow
1. Sign in
2. Click "New Resume"
3. Fill data → click "Save"
4. Go back to dashboard
5. Click "Edit" → resume loads
6. Click "Download" → PDF exports

---

## 🛠️ Troubleshooting

### "Firebase: Error (auth/configuration-not-found)"
- Check `.env` file has correct values
- Restart dev server after changing `.env`

### "Missing or insufficient permissions"
- Check Firestore rules allow authenticated users
- Ensure `userId` field matches `request.auth.uid`

### Buttons not working
- Clear browser cache
- Check browser console for errors
- Verify z-index fix is applied (overlay should be `z-[50]`)

### Resume not saving
- Check browser console for Firestore errors
- Verify user is authenticated (`user` object exists)
- Check Firestore rules

---

## 📚 Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS
- **Auth**: Firebase Authentication
- **Database**: Cloud Firestore
- **PDF Export**: react-to-print
- **Icons**: lucide-react

---

## 🎯 Next Steps (Optional Enhancements)

1. **Email verification**: Require email confirmation before download
2. **Resume sharing**: Generate public links
3. **Export formats**: Add DOCX, JSON export
4. **AI suggestions**: Integrate OpenAI for content suggestions
5. **Analytics**: Track resume views/downloads
6. **Payment**: Premium templates behind paywall

---

## 📝 License

MIT

---

## 🤝 Support

For issues, check:
1. Browser console errors
2. Firebase Console → Authentication/Firestore logs
3. Network tab (check API calls)

**Common fixes**:
- Clear `localStorage`
- Sign out and sign in again
- Check Firestore rules
- Verify `.env` values

---

**Built with ❤️ using React + Firebase**
