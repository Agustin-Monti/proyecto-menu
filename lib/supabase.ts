import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos
export interface Category {
  id: number
  name: string
  description: string | null
  display_order: number | null
  is_active: boolean | null
  created_at: string
}

export interface MenuItem {
  id: number
  name: string
  description: string | null
  price: number
  category_id: number | null
  image_url: string | null
  available: boolean | null
  created_at: string
}

export interface MenuItemWithCategory extends MenuItem {
  categories?: Category
}