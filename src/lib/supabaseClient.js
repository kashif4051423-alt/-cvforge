import { createClient } from '@supabase/supabase-js';

// Tumhare .env se values le rahe hain
const url = import.meta.env.VITE_SUPABASE_URL || '';
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Configuration check: URL valid and key is not a placeholder
const isConfigured = url.startsWith('https://')
  && key.length > 20
  && !url.includes('YOUR_PROJECT')
  && !key.includes('YOUR_ANON')
  && !key.includes('PASTE_YOUR');

// Agar config sahi hai, to Supabase client banayein
export const supabase = isConfigured
  ? createClient(url, key, {
      auth: {
        persistSession:    true,
        autoRefreshToken:  true,
        detectSessionInUrl: true,
        storageKey:        'kashcvbuilder-auth',
        storage:           window.localStorage,
      },
    })
  : buildStub();

// Agar configuration missing hai, stub return karo
function buildStub() {
  console.warn(
    '[kashCVBuilder] Supabase not configured.\n' +
    'Add to your .env file:\n' +
    '  VITE_SUPABASE_URL=https://xxxx.supabase.co\n' +
    '  VITE_SUPABASE_ANON_KEY=eyJ...\n' +
    'Get these from: Supabase Dashboard → Settings → API'
  );

  // Stub functions jo real Supabase ke functions ko mimic karte hain
  const noOp = () => Promise.resolve({ data: null, error: null });
  const stub = {
    auth: {
      getSession:         () => Promise.resolve({ data: { session: null }, error: null }),
      onAuthStateChange:  () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      signUp:             () => Promise.resolve({ data: null, error: { message: 'Authentication is not configured. Go to Supabase Dashboard → Settings → API and copy the "anon public" key (starts with eyJ...) into your .env file as VITE_SUPABASE_ANON_KEY.' } }),
      signInWithPassword: () => Promise.resolve({ data: null, error: { message: 'Authentication is not configured. Go to Supabase Dashboard → Settings → API and copy the "anon public" key (starts with eyJ...) into your .env file as VITE_SUPABASE_ANON_KEY.' } }),
      signInWithOAuth:    () => Promise.resolve({ error: { message: 'Authentication is not configured. Add your Supabase credentials to .env file.' } }),
      signOut:            () => Promise.resolve({ error: null }),
    },
    from: () => ({
      select:  () => ({ eq: () => ({ order: () => Promise.resolve({ data: [], error: null }) }) }),
      insert:  () => ({ select: () => ({ single: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured.' } }) }) }),
      update:  () => ({ eq: () => ({ eq: () => ({ select: () => ({ single: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured.' } }) }) }) }) }),
      delete:  () => ({ eq: () => ({ eq: () => Promise.resolve({ error: null }) }) }),
    }),
  };
  return stub;
}
