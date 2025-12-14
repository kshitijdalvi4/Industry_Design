import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Design {
  id: string
  name: string
  description?: string
  shape_type: 'superformula' | 'naca_airfoil' | 'bezier_surface'
  parameters: Record<string, any>
  thumbnail?: string
  created_at: string
  updated_at: string
  user_id?: string
}
