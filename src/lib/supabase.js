import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// 只有填写了真实 anon key 才算配置成功（JWT 格式以 eyJ 开头，占位符不算）
const hasRealKey = supabaseAnonKey && 
  supabaseAnonKey !== 'your_anon_key_here' && 
  (supabaseAnonKey.length > 20 || String(supabaseAnonKey).startsWith('eyJ'))

export const supabase = supabaseUrl && hasRealKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export const isSupabaseConfigured = () => Boolean(supabase)
