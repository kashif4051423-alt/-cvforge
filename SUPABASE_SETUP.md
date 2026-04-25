# kashCVBuilder — Supabase Setup Guide

Complete step-by-step guide to connect your React app to Supabase.

---

## 🎯 Overview

This app uses **Supabase** for:
- **Authentication**: Email/password + Google OAuth
- **Database**: PostgreSQL with Row Level Security (RLS)
- **Security**: Users can only access their own resumes (enforced at DB level)

**Important**: We use ONLY the `anon` (public) key — never the `service_role` key. RLS protects all data.

---

## 📋 Prerequisites

- Node.js installed
- A Supabase account (free tier works)

---

## 🚀 Step-by-Step Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click **New Project**
3. Fill in:
   - **Name**: `kashcvbuilder` (or any name)
   - **Database Password**: Generate a strong password (save it somewhere safe)
   - **Region**: Choose closest to your users
4. Click **Create new project**
5. Wait 2-3 minutes for provisioning

---

### 2. Run Database Setup SQL

1. In Supabase Dashboard → **SQL Editor** (left sidebar)
2. Click **New Query**
3. Copy the entire contents of `supabase-setup.sql` from this repo
4. Paste into the SQL editor
5. Click **Run** (or press Ctrl+Enter)
6. You should see: `Success. No rows returned`

This creates:
- `resumes` table with proper schema
- Row Level Security (RLS) policies
- Auto-update trigger for `updated_at`
- Performance indexes

---

### 3. Enable Authentication Providers

#### Email/Password (Required)

1. Go to **Authentication** → **Providers** (left sidebar)
2. Find **Email** in the list
3. Toggle it **ON** (should be enabled by default)
4. (Optional) Scroll down → **Email Confirmation** → Toggle OFF for development
   - This lets you test without confirming emails
   - Re-enable for production

#### Google OAuth (Optional)

1. In **Authentication** → **Providers**
2. Find **Google** → Click **Enable**
3. You'll need:
   - **Client ID** from Google Cloud Console
   - **Client Secret** from Google Cloud Console
4. Follow [Supabase's Google OAuth guide](https://supabase.com/docs/guides/auth/social-login/auth-google)

---

### 4. Get Your API Credentials

1. Go to **Settings** → **API** (left sidebar)
2. You'll see two sections:

#### Project URL
```
https://xxxxxxxxxxxxx.supabase.co
```
Copy this entire URL.

#### Project API keys
You'll see two keys:
- ✅ **anon public** — This is what we need (safe for browser)
- ❌ **service_role** — NEVER use this in frontend (bypasses RLS)

Copy the **anon public** key (starts with `eyJ...`).

---

### 5. Configure Environment Variables

1. Open `.env` file in your project root
2. Replace the placeholder values:

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Important**:
- Use `VITE_` prefix (required by Vite)
- Use the **anon public** key, NOT service_role
- Never commit `.env` to Git (already in `.gitignore`)

---

### 6. Test the Connection

1. Start the dev server:
   ```bash
   npm run dev
   ```

2. Open [http://localhost:5173](http://localhost:5173)

3. If you see an error about missing env vars, restart the dev server:
   ```bash
   # Stop the server (Ctrl+C)
   npm run dev
   ```

4. Test authentication:
   - Click "Get Started"
   - Try signing up with an email
   - Check Supabase Dashboard → **Authentication** → **Users** to see the new user

5. Test database:
   - Create a resume
   - Click "Save"
   - Check Supabase Dashboard → **Table Editor** → **resumes** to see the saved data

---

## 🔒 Security Checklist

✅ **RLS is enabled** — Users can only access their own resumes  
✅ **Anon key is used** — Safe to expose in browser  
✅ **Service role key is NOT used** — Never in frontend code  
✅ **Policies are granular** — Separate SELECT, INSERT, UPDATE, DELETE policies  
✅ **User ID validation** — All queries check `auth.uid() = user_id`  
✅ **Cascade delete** — Deleting a user deletes their resumes automatically  

---

## 🧪 Testing

### Test Authentication

```bash
# Sign up
1. Click "Get Started" → "Sign Up"
2. Enter: name, email, password
3. Check Supabase Dashboard → Authentication → Users

# Sign in
1. Click "Sign In"
2. Enter: email, password
3. Should redirect to dashboard

# Sign out
1. Click "Sign Out"
2. Should redirect to templates page
```

### Test Database

```bash
# Create resume
1. Sign in
2. Fill resume form
3. Click "Save"
4. Check Supabase Dashboard → Table Editor → resumes

# Update resume
1. Edit the resume
2. Click "Save" again
3. Check updated_at timestamp changed

# Delete resume
1. Go to Dashboard
2. Click trash icon on a resume
3. Confirm deletion
4. Check Supabase Table Editor (row should be gone)
```

---

## 🐛 Troubleshooting

### "Missing Supabase environment variables"
- Check `.env` file exists in project root
- Check variable names start with `VITE_`
- Restart dev server after changing `.env`

### "Failed to fetch resumes: permission denied"
- Check RLS policies are created (run `supabase-setup.sql` again)
- Check you're signed in (user object exists)
- Check Supabase Dashboard → Table Editor → resumes → RLS is enabled

### "Invalid API key"
- Check you copied the **anon public** key, not service_role
- Check for extra spaces or line breaks in `.env`
- Regenerate the key in Supabase Dashboard → Settings → API

### "Email not confirmed"
- Disable email confirmation: Authentication → Settings → Confirm email → OFF
- Or check your email inbox for confirmation link

### Google OAuth not working
- Check redirect URL is configured in Google Cloud Console
- Check Client ID and Secret are correct in Supabase
- Check `window.location.origin` matches your domain

---

## 📦 Production Deployment

### Vercel / Netlify

1. Push code to GitHub
2. Connect repo to Vercel/Netlify
3. Add environment variables in dashboard:
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGc...
   ```
4. Deploy

### Environment Variables

- **Development**: `.env` file (local only, gitignored)
- **Production**: Set in hosting platform dashboard (Vercel/Netlify/etc.)

---

## 🔐 Security Best Practices

### ✅ DO

- Use anon/public key in frontend
- Enable RLS on all tables
- Write granular RLS policies
- Validate user_id in policies
- Use `auth.uid()` in policies
- Keep service_role key on server only

### ❌ DON'T

- Use service_role key in frontend
- Disable RLS in production
- Trust client-side validation alone
- Store passwords in your code
- Commit `.env` to Git

---

## 📚 Additional Resources

- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)

---

## 🆘 Support

If you encounter issues:

1. Check browser console for errors
2. Check Supabase Dashboard → Logs
3. Verify RLS policies in Table Editor
4. Test queries in SQL Editor

---

**Built with ❤️ using React + Supabase**
