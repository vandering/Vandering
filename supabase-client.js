/* VANDERING NEW GENERATION Supabase browser client.
   Public publishable key only. Never place a secret/service-role key here. */
(() => {
  const SUPABASE_URL = 'https://spemvdxacbtqqhwynjyh.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_kE4IYIwnYYb2I-MqbZgnjg_M-qhZ2';

  if (!window.supabase?.createClient) {
    console.error('Supabase JS did not load.');
    return;
  }

  window.vandSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }
  );
})();
