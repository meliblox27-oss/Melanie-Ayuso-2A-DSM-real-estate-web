import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const isMock = !supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('YOUR_SUPABASE_URL');

if (isMock) {
    console.warn("⚠️ Modo Demo: Usando autenticación simulada.");
}

export const supabase = isMock ? null : createClient(supabaseUrl, supabaseAnonKey)

// --- NUEVAS FUNCIONES PARA EMAIL/PASSWORD ---

export async function signUpWithEmail(email, password) {
  if (isMock) return { data: { user: {} }, error: null };
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })
  return { data, error }
}

export async function signInWithEmail(email, password) {
  if (isMock) {
    localStorage.setItem('mock_session', 'true');
    return { data: { user: {} }, error: null };
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

// --- FUNCIONES EXISTENTES ---

export async function signInWithGoogle() {
  if (isMock) {
    localStorage.setItem('mock_session', 'true');
    return { data: { user: {} }, error: null };
  }
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin
    }
  })
  if (error) alert('Error: ' + error.message)
  return { data, error }
}

export async function signInWithGithub() {
  if (isMock) {
    localStorage.setItem('mock_session', 'true');
    return { data: { user: {} }, error: null };
  }
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: window.location.origin
    }
  })
  if (error) alert('Error: ' + error.message)
  return { data, error }
}

export async function signOut() {
  if (isMock) {
    localStorage.removeItem('mock_session');
    return { error: null };
  }
  const { error } = await supabase.auth.signOut()
  if (error) console.error('Error logging out:', error.message)
}

export async function getSession() {
  if (isMock) {
    const hasSession = localStorage.getItem('mock_session');
    if (hasSession) {
      return {
        user: {
          email: 'melanieayuso27@gmail.com',
          user_metadata: {
            full_name: 'Melanie Ayuso Molina',
            avatar_url: 'https://i.pravatar.cc/150?u=melanie'
          }
        }
      }
    }
    return null;
  }
  const { data: { session }, error } = await supabase.auth.getSession()
  return session
}
