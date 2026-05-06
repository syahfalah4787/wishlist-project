import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables')
  if (typeof window !== 'undefined') {
    alert('Missing Supabase configuration. Please check your .env.local file.')
  }
}

export const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || '',
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    db: {
      schema: 'public'
    }
  }
)

// Helper function untuk cek storage
export const checkStorageConnection = async () => {
  try {
    const { data, error } = await supabase.storage
      .from('attachments')
      .list('', { limit: 1 })
    
    return {
      connected: !error,
      error: error?.message,
      bucketExists: !error
    }
  } catch (error) {
    return {
      connected: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      bucketExists: false
    }
  }
}